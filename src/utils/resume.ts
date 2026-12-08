import { existsSync } from "node:fs";
import { join } from "node:path";

// Resume links appear only once public/resume.pdf exists, so a recruiter
// never lands on a missing file. Drop the PDF in and rebuild to show them.
export const hasResume = existsSync(join(process.cwd(), "public", "resume.pdf"));
export const resumeHref = "/resume.pdf";
