import { query } from "@/infra/database";

export const dynamic = "force-dynamic";

type DatabaseStatusRow = {
  version: string;
  max_connections: number;
  opened_connections: number;
};

export async function GET() {
  const updatedAt = new Date().toISOString();

  const result = await query<DatabaseStatusRow>(`
    SELECT
      current_setting('server_version') AS version,
      current_setting('max_connections')::int AS max_connections,
      (
        SELECT count(*)::int
        FROM pg_stat_activity
        WHERE datname = current_database()
      ) AS opened_connections
  `);

  const database = result.rows[0];

  if (!database) {
    throw new Error("Database status query returned no rows");
  }

  return Response.json({
    updated_at: updatedAt,
    dependencies: {
      database: {
        version: database.version,
        max_connections: database.max_connections,
        opened_connections: database.opened_connections,
      },
    },
  });
}
