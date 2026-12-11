import { Pool, type QueryResult, type QueryResultRow } from "pg";

type GlobalWithPool = typeof globalThis & {
  databasePool?: Pool;
};

const globalWithPool = globalThis as GlobalWithPool;

function getPool(): Pool {
  if (globalWithPool.databasePool) {
    return globalWithPool.databasePool;
  }

  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("DATABASE_URL is not set");
  }

  const pool = new Pool({ connectionString });
  globalWithPool.databasePool = pool;

  return pool;
}

export function query<T extends QueryResultRow>(
  text: string,
  values?: unknown[],
): Promise<QueryResult<T>> {
  return getPool().query<T>(text, values);
}
