
import "dotenv/config";
import { Router } from "express";
import { DatabaseSync } from "node:sqlite";
import { randomUUID } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import argon2 from "argon2";
import jwt from "jsonwebtoken";
import { rateLimit } from "express-rate-limit";
import { z } from "zod";

const router = Router();

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET || JWT_SECRET.length < 64) {
    throw new Error("A strong JWT_SECRET is required.");
}

const dbPath = process.env.SQLITE_DB_PATH
    ? path.resolve(process.env.SQLITE_DB_PATH)
    : path.resolve(process.cwd(), "users.db");

fs.mkdirSync(path.dirname(dbPath), { recursive: true });

const db = new DatabaseSync(dbPath);

db.exec(`
    CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
`);

interface User {
    id: string;
    name: string;
    email: string;
    password_hash: string;
}

const registerSchema = z.object({
    name: z.string().trim().min(2).max(100),
    email: z.string().trim().email().max(254),
    password: z.string().min(8).max(16)
});

const loginSchema = z.object({
    email: z.string().trim().email().max(254),
    password: z.string().min(1).max(128)
});

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        error: "Too many attempts. Please try again later."
    }
});

const hashOptions = {
    type: argon2.argon2id,
    memoryCost: 19456,
    timeCost: 2,
    parallelism: 1
} as const;

const dummyHash = argon2.hash(
    randomUUID(),
    hashOptions
);

function createToken(userId: string) {
    return jwt.sign(
        {},
        JWT_SECRET!,
        {
            algorithm: "HS256",
            subject: userId,
            issuer: "noticeproof-ai",
            audience: "noticeproof-frontend",
            expiresIn: "1h"
        }
    );
}

// REGISTER USER
router.post("/register", authLimiter, async (req, res) => {
    try {
        const parsed = registerSchema.safeParse(req.body);

        if (!parsed.success) {
            return res.status(400).json({
                success: false,
                error: "Provide a valid name, email and password of 8–16 characters."
            });
        }

        const name = parsed.data.name;
        const email = parsed.data.email.toLowerCase();

        const passwordHash = await argon2.hash(
            parsed.data.password,
            hashOptions
        );

        const id = randomUUID();

        const result = db.prepare(`
            INSERT INTO users
            (id, name, email, password_hash)
            VALUES (?, ?, ?, ?)
            ON CONFLICT(email) DO NOTHING
        `).run(id, name, email, passwordHash);

        if (Number(result.changes) === 0) {
            return res.status(409).json({
                success: false,
                error: "Unable to register this account."
            });
        }

        return res.status(201).json({
            success: true,
            message: "Registration successful.",
            token: createToken(id),
            user: { id, name, email }
        });

    } catch {
        return res.status(500).json({
            success: false,
            error: "Registration failed."
        });
    }
});

// LOGIN USER
router.post("/login", authLimiter, async (req, res) => {
    try {
        const parsed = loginSchema.safeParse(req.body);

        if (!parsed.success) {
            return res.status(400).json({
                success: false,
                error: "Invalid email or password."
            });
        }

        const email = parsed.data.email.toLowerCase();

        const user = db.prepare(`
            SELECT * FROM users WHERE email = ?
        `).get(email) as User | undefined;

        const passwordValid = await argon2.verify(
            user?.password_hash ?? await dummyHash,
            parsed.data.password
        );

        if (!user || !passwordValid) {
            return res.status(401).json({
                success: false,
                error: "Invalid email or password."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Login successful.",
            token: createToken(user.id),
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });

    } catch {
        return res.status(500).json({
            success: false,
            error: "Authentication service failed."
        });
    }
});

// VERIFY CURRENT USER
router.get("/me", (req, res) => {
    try {
        const authorization = req.headers.authorization;

        if (!authorization?.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                error: "Authentication required."
            });
        }

        const token = authorization.slice(7);

        const decoded = jwt.verify(token, JWT_SECRET!, {
            algorithms: ["HS256"],
            issuer: "noticeproof-ai",
            audience: "noticeproof-frontend"
        });

        if (
            typeof decoded === "string" ||
            typeof decoded.sub !== "string" ||
            typeof decoded.exp !== "number"
        ) {
            return res.status(401).json({
                success: false,
                error: "Invalid token."
            });
        }

        const user = db.prepare(`
            SELECT id, name, email
            FROM users WHERE id = ?
        `).get(decoded.sub);

        if (!user) {
            return res.status(401).json({
                success: false,
                error: "Authentication failed."
            });
        }

        return res.json({
            success: true,
            user
        });

    } catch {
        return res.status(401).json({
            success: false,
            error: "Invalid or expired token."
        });
    }
});

export default router;
