-- ComicVerse Supabase schema (apply when connecting a real project)

create extension if not exists "pgcrypto";

create table if not exists profiles (
  id uuid primary key default gen_random_uuid(),
  clerk_id text unique,
  username text unique not null,
  display_name text not null,
  bio text default '',
  avatar_url text,
  character jsonb not null default '{}',
  status text default 'offline',
  created_at timestamptz default now()
);

create table if not exists conversations (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('dm', 'group', 'community')),
  name text not null,
  description text,
  member_ids text[] default '{}',
  community_id uuid,
  pinned_message_ids text[] default '{}',
  created_at timestamptz default now()
);

create table if not exists messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid references conversations(id) on delete cascade,
  sender_id text not null,
  content text not null,
  type text default 'text',
  emotion text default 'neutral',
  scene text,
  reactions jsonb default '[]',
  pinned boolean default false,
  bookmarked boolean default false,
  read_by text[] default '{}',
  created_at timestamptz default now()
);

create table if not exists communities (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  description text,
  member_count int default 0,
  is_public boolean default true,
  created_at timestamptz default now()
);

create table if not exists comic_strips (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid references conversations(id) on delete cascade,
  title text,
  panels jsonb not null default '[]',
  updated_at timestamptz default now()
);

create index if not exists messages_conversation_idx on messages(conversation_id, created_at);
