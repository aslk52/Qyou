# Qyou – Canvas-stil (Next.js)

Snygg Next.js-app (med enkla UI-komponenter inkluderade) som matchar canvas-versionen.

## Kom igång lokalt
1) Installera Node.js (LTS) från https://nodejs.org
2) Packa upp zipen och öppna en terminal i mappen.
3) Kör:
```bash
npm install
npm run dev
```
4) Öppna http://localhost:3000 och fyll i Supabase **URL** + **Anon key** i appen.

## Supabase – SQL (kör i SQL Editor)
```sql
create table if not exists rooms (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  teacher_code text unique not null,
  title text,
  created_at timestamptz default now()
);

create table if not exists requests (
  id uuid primary key default gen_random_uuid(),
  room_code text references rooms(code) on delete cascade,
  student_name text not null,
  status text not null default 'queued',
  assigned_to text,
  note text,
  created_at timestamptz default now(),
  assigned_at timestamptz,
  done_at timestamptz
);

create index if not exists requests_room_created_idx on requests (room_code, created_at);

alter table rooms enable row level security;
alter table requests enable row level security;
drop policy if exists "rooms all" on rooms;
drop policy if exists "requests all" on requests;
create policy "rooms all" on rooms for all using (true) with check (true);
create policy "requests all" on requests for all using (true) with check (true);
```

I **Table editor**: öppna `rooms` och `requests` → **More (•••)** → **Enable Realtime**.

## Deploy till Vercel
- Skapa nytt Vercel-projekt, importera ditt GitHub-repo.
- Lägg env-variabler:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Deploy, klart.
