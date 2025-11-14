import { pool } from "./pool";

export async function query<T = any>(sql: string, params?: any[]): Promise<T[]> {
  const [rows] = await pool.query(sql, params)
  return rows as T[]
}

export async function queryOne<T = any>(sql: string, params?: any[]): Promise<T | null> {
  const [rows] = await pool.query(sql, params)
  const result = rows as T[]
  return result.length ? result[0] : null
}
