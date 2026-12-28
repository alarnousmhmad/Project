-- Future server schema; not used by the static GitHub Pages build.
create table users (id uuid primary key, display_name text not null, locale text not null default 'ar', reminder_time time, created_at timestamptz not null default now());
create table circles (id uuid primary key, owner_id uuid not null references users(id) on delete cascade, invite_code text not null unique, status text not null default 'active', created_at timestamptz not null default now());
create table circle_members (circle_id uuid not null references circles(id) on delete cascade, user_id uuid not null references users(id) on delete cascade, role text not null default 'member', joined_at timestamptz not null default now(), primary key (circle_id,user_id));
create table daily_portions (id uuid primary key, date date not null unique, start_page integer not null, end_page integer not null, surah_label text not null);
create table completions (portion_id uuid not null references daily_portions(id) on delete cascade, user_id uuid not null references users(id) on delete cascade, completed_at timestamptz not null default now(), primary key (portion_id,user_id));
create index circle_members_user_idx on circle_members(user_id);
create index completions_user_idx on completions(user_id, completed_at desc);
