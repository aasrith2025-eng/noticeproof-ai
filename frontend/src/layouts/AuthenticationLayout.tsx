import type { ReactNode } from 'react';
import { BrandLogo } from '../assets/BrandLogo';
import { AnimatedBackground } from '../components/AnimatedBackground';

interface AuthenticationLayoutProps {
  children: ReactNode;
}

/**
 * Centered Authentication Layout
 * ------------------------------
 * Strictly center-aligned single vertical composition:
 * 1. NoticeProof Logo
 * 2. NoticeProof Name
 * 3. Verify Before You Apply Tagline
 * 4. Small spacing
 * 5. Stationary Glassmorphism Card (max-w 440px)
 * 6. Subtle Footer
 *
 * The foreground composition remains completely stationary while the
 * AnimatedBackground layer moves continuously behind it.
 */
export function AuthenticationLayout({ children }: AuthenticationLayoutProps) {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden flex flex-col items-center justify-center px-4 py-8 sm:py-12">
      <AnimatedBackground />

      <main className="relative z-10 w-full max-w-[440px] flex flex-col items-center">
        {/* Stationary Brand Lockup Above the Card */}
        <header className="mb-6 flex flex-col items-center text-center">
          <BrandLogo size="lg" showTagline align="center" />
        </header>

        {/* Stationary Glassmorphism Auth Card */}
        <section
          aria-label="Authentication panel"
          className="w-full rounded-3xl bg-white/86 backdrop-blur-md border border-white/95 shadow-[0_20px_55px_-18px_rgba(79,70,229,0.18),0_2px_12px_-2px_rgba(15,23,42,0.05)] p-6 sm:p-8"
        >
          {children}
        </section>

        {/* Subtle Footer */}
        <footer className="mt-6 text-center text-xs text-[#64748B] max-w-sm leading-relaxed">
          <p>
            NoticeProof · Student &amp; Graduate Opportunity Verification Platform
          </p>
          <p className="mt-1">
            Frontend Prototype · Demo workspace requires no credentials
          </p>
        </footer>
      </main>
    </div>
  );
}
