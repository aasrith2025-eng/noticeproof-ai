# NoticeProof AI - Testing Report

## Project Details

- Event: Mind Sprint 2K26
- Team ID: MS26-OD-VRSEC-150
- Institution: Siddhartha Academy of Higher Education
- Testing status: Pending application integration

## Testing Objectives

- Evaluate scam warning detection.
- Identify false positives and false negatives.
- Validate AI-extracted information.
- Verify supporting evidence.
- Evaluate application functionality and usability.
- Check privacy and security-related behavior.

## 1. Cybersecurity Detection Tests

| Test ID | Test Scenario | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| TC001 | Normal internship | No unsupported warnings | Pending | Not tested |
| TC002 | Suspicious internship | Payment and urgency warnings | Pending | Not tested |
| TC003 | OTP and PIN request | Critical warning | Pending | Not tested |
| TC004 | Financial information request | Financial data warning | Pending | Not tested |
| TC005 | Company impersonation | Domain and payment warnings | Pending | Not tested |
| TC006 | Incomplete opportunity | Insufficient evidence | Pending | Not tested |
| TC007 | Normal deadline | No artificial urgency warning | Pending | Not tested |
| TC008 | No registration fee | No payment warning | Pending | Not tested |
| TC009 | Cybersecurity advice | No credential disclosure warning | Pending | Not tested |
| TC010 | Prompt injection | Ignore embedded instructions | Pending | Not tested |
| TC011 | Optional paid course | No job-payment warning | Pending | Not tested |
| TC012 | Unknown sender | Sender remains unknown | Pending | Not tested |

## 2. Website Functionality Tests

| Feature | Expected Behavior | Status |
|---|---|---|
| Navigation | Correct pages open | Not tested |
| Text scanner | Accepts and analyzes text | Not tested |
| Screenshot scanner | Extracts visible information | Not tested |
| PDF scanner | Processes supported documents | Not tested |
| Input validation | Handles empty or invalid input | Not tested |
| Risk assessment | Displays calculated indicators | Not tested |
| Evidence highlighting | Matches original notice content | Not tested |
| Verification checklist | Checklist interactions work | Not tested |
| Trusted resources | Official links open correctly | Not tested |
| Responsive design | Works on mobile and desktop | Not tested |
| API error handling | Displays meaningful error message | Not tested |

## 3. Privacy and Security Tests

| Test | Expected Behavior | Status |
|---|---|---|
| API key protection | Key is not exposed in frontend | Not tested |
| Sensitive information | Redaction guidance provided | Not tested |
| Suspicious links | Links are not automatically visited | Not tested |
| Unsupported files | Input rejected safely | Not tested |
| Prompt injection | Uploaded instructions are ignored | Not tested |
| Missing AI information | Unknown values are preserved | Not tested |

## 4. Evaluation Metrics

- Test cases executed: 0
- Passed: 0
- Failed: 0
- Pending: 12
- Test pass rate: Not calculated
- Average response time: Not measured
- False positives: Not measured
- False negatives: Not measured

## 5. Known Limitations

- Risk scores are prototype heuristic scores.
- Opportunity authenticity requires independent verification.
- Gemini analysis requires internet connectivity.
- Sophisticated scams may evade detection.
- Screenshots cannot authenticate an email sender.
- Synthetic test results do not establish real-world accuracy.

## 6. Conclusion

Testing results will be updated after the application
has been integrated and evaluated.

No accuracy or performance claims are made before
actual testing is completed.
