import { z } from "zod"


const optionalString = z .string() .optional() .transform((v) => (v && v.trim() !== "" ? v : undefined));

const envSchema  = z.object({
    NODE_ENV: z.enum(["development","test","production",]).default("development"),
    PORT: z.coerce.number().int().positive().default(3000),
    HOST: z.string().default("0.0.0.0"),
    LOG_LEVEL: z.enum(["fatal","error","warn","info","debug","trace","silent"]).default("info"),

    DATABASE_URL: z.string().min(1,"DATABASE_URL is required"),
    TEST_DATABASE_URL: optionalString,

    COOKIE_SECRET: z.string().min(32,"COOKIE_SECRET must be at least 32 characters"),
    SESSION_TTL_DAYS: z.coerce.number().int().positive().default(30),


    SMTP_HOST: optionalString,
    SMTP_PORT: z.coerce.number().int().positive().default(587),
    SMTP_USER: optionalString,
    SMTP_PASS:optionalString,
    MAIL_FROM:z.string().default("no-reply@example.com"),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success){
    console.error("Invalid environment variable: ")
    for (const issue of parsed.error.issues) {
        console.error(` -${issue.path.join(".")}: ${issue.message}`);
    }
    process.exit(1);
}

export const env = parsed.data;
export type Env = typeof env;

export const isProd = env.NODE_ENV === "production";
export const isTest = env.NODE_ENV === "test";
