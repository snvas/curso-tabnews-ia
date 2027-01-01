import {
  Pool,
  type PoolConfig,
  type QueryResult,
  type QueryResultRow,
} from "pg";

type GlobalWithPool = typeof globalThis & {
  databasePool?: Pool;
};

const globalWithPool = globalThis as GlobalWithPool;

function isLocalHost(host: string | undefined): boolean {
  return (
    !host || host === "localhost" || host === "127.0.0.1" || host === "::1"
  );
}

function getDatabaseUrlHost(connectionString: string): string | undefined {
  try {
    return new URL(connectionString).hostname;
  } catch {
    return undefined;
  }
}

function getSslConfig(
  host: string | undefined,
  connectionString?: string,
): PoolConfig["ssl"] {
  if (connectionString) {
    try {
      const sslmode = new URL(connectionString).searchParams.get("sslmode");

      if (sslmode === "disable") {
        return false;
      }

      if (sslmode) {
        return true;
      }
    } catch {
      // Fall through to the host check when the URL cannot be parsed.
    }
  }

  if (isLocalHost(host)) {
    return false;
  }

  return true;
}

function getPoolConfig(): PoolConfig {
  const databaseUrl = process.env.DATABASE_URL;

  if (databaseUrl) {
    return {
      connectionString: databaseUrl,
      ssl: getSslConfig(getDatabaseUrlHost(databaseUrl), databaseUrl),
    };
  }

  const user = process.env.POSTGRES_USER;
  const password = process.env.POSTGRES_PASSWORD;
  const database = process.env.POSTGRES_DB;
  const host = process.env.POSTGRES_HOST ?? "localhost";
  const port = Number(process.env.POSTGRES_PORT ?? "5432");

  if (!user || !password || !database) {
    throw new Error(
      "DATABASE_URL is not set, and POSTGRES_USER, POSTGRES_PASSWORD, or POSTGRES_DB is missing",
    );
  }

  return {
    host,
    port,
    user,
    password,
    database,
    ssl: getSslConfig(host),
  };
}

function getPool(): Pool {
  if (globalWithPool.databasePool) {
    return globalWithPool.databasePool;
  }

  const pool = new Pool(getPoolConfig());
  globalWithPool.databasePool = pool;

  return pool;
}

export function query<T extends QueryResultRow>(
  text: string,
  values?: unknown[],
): Promise<QueryResult<T>> {
  return getPool().query<T>(text, values);
}
