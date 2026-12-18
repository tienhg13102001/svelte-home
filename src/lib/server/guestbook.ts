import { neon } from '@neondatabase/serverless';
import { DATABASE_URL } from '$app/env/private';

const sql = neon(DATABASE_URL);
export interface Entry {
  id: number;
  name: string;
  message: string;
}

export async function getEntries(): Promise<Entry[]> {
  const rows = await sql`
                select id, name, message from guestbook order by created_at desc
        `;
  return rows as Entry[];
}

export async function addEntry(name: string, message: string) {
  await sql`insert into guestbook (name, message) values (${name}, ${message})`;
}

export async function removeEntry(id: number) {
  await sql`delete from guestbook where id = ${id}`;
}