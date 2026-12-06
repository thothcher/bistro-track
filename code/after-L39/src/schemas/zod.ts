import { z } from "zod";

// Zod 4 can compile a schema into a faster function with `new Function` (a form of eval).
// It first checks whether eval is allowed, and under our Content-Security-Policy (L39) that
// check alone shows up as a CSP violation in the console. jitless: never try, never report.
// The schemas import z from here, so this line runs before any schema exists.
z.config({ jitless: true });

export { z };
