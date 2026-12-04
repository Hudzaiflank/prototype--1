if (!globalThis.WebSocketPair) await import("dotenv/config");

const DEFAULT_FRONTEND_URLS = {
  development: [
    "http://localhost:5173",
    "https://prototype--1.pages.dev",
    "https://phillyogo-frontend.pages.dev",
    "https://piscall.com",
    "https://www.piscall.com",
  ],
  production: ["https://piscall.com"],
};

function parseFrontendUrls(value) {
  return [
    ...new Set(
      (value ?? "")
        .split(",")
        .map((url) => url.trim())
        .filter(Boolean)
        .map((url) => url.replace(/\/+$/, "")),
    ),
  ];
}

export function getFrontendUrls(nodeEnv, configuredUrls) {
  const origins = [
    ...(DEFAULT_FRONTEND_URLS[nodeEnv] ?? DEFAULT_FRONTEND_URLS.development),
    ...parseFrontendUrls(configuredUrls),
  ];
  return [
    ...new Set(
      origins.filter((origin) => {
        if (nodeEnv !== "production") return true;
        try {
          const parsed = new URL(origin);
          const hostname = parsed.hostname.toLowerCase();
          return (
            parsed.protocol === "https:" &&
            hostname !== "localhost" &&
            !hostname.endsWith(".localhost") &&
            !hostname.startsWith("127.") &&
            hostname !== "[::1]" &&
            hostname !== "0.0.0.0"
          );
        } catch {
          return false;
        }
      }),
    ),
  ];
}

const nodeEnv = process.env.NODE_ENV ?? "development";

export const env = {
  nodeEnv,
  port: Number(process.env.PORT ?? 3000),
  apiPrefix: process.env.API_PREFIX ?? "/api/v1",
  frontendUrl:
    process.env.FRONTEND_URL ??
    (nodeEnv === "production"
      ? "https://piscall.com"
      : "http://localhost:5173"),
  frontendUrls: getFrontendUrls(
    nodeEnv,
    process.env.FRONTEND_URLS ?? process.env.FRONTEND_URL,
  ),
  refreshCookieName: process.env.REFRESH_COOKIE_NAME ?? "phillyogo_refresh",
  retentionDays: Number(process.env.RETENTION_DAYS ?? 30),
  database: {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT ?? 3306),
    name: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    ssl: process.env.DB_SSL === "true",
    sslCa: process.env.DB_SSL_CA?.replace(/\\n/g, "\n"),
    connectionLimit: Number(process.env.DB_CONNECTION_LIMIT ?? 10),
    slowQueryMs: Number(process.env.DB_SLOW_QUERY_MS ?? 500),
  },
  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET,
    accessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN ?? "2h",
    refreshSecret: process.env.JWT_REFRESH_SECRET,
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN ?? "30d",
  },
  seed: {
    superAdminEmail: process.env.SEED_SUPER_ADMIN_EMAIL,
    superAdminPassword: process.env.SEED_SUPER_ADMIN_PASSWORD,
    sampleSchoolName: process.env.SEED_SCHOOL_NAME,
    sampleSchoolDomain: process.env.SEED_SCHOOL_DOMAIN,
    sampleSchoolAdminPassword: process.env.SEED_SCHOOL_ADMIN_PASSWORD,
  },
};
