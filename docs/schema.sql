-- ONEXT Generation: PostgreSQL schema for the production backend. Not yet deployed or run against a database.
-- Public profiles and private contact data live in separate tables, so a public query cannot leak an email or phone.

create type app_role as enum ('reviewer', 'editor', 'admin');
create type nomination_status as enum ('pending', 'in_review', 'approved', 'rejected');
create type publication_status as enum ('draft', 'published', 'hidden');

create table institutions (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  governorate text not null,
  website text,
  logo_path text,                        -- only when supplied by the institution
  status publication_status not null default 'draft',
  joined_at date
);

create table tracks (slug text primary key, name text not null, latin text not null, summary text not null, sort smallint not null);
create table fields (slug text primary key, name text not null);

create table staff (
  user_id uuid primary key,              -- id issued by the auth provider
  role app_role not null,
  institution_id uuid references institutions(id), -- null = central team
  created_at timestamptz not null default now()
);

-- Everything submitted through the form. Never readable by the public.
create table nominations (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  status nomination_status not null default 'pending',
  nomination_type text not null check (nomination_type in ('self', 'other')),
  nominator_name text,
  nominator_contact text,
  full_name text not null,
  gender text not null check (gender in ('male', 'female')), -- selects the default avatar
  email text not null,
  phone text,
  institution_name text not null,        -- as typed; a reviewer links it to institutions
  institution_id uuid references institutions(id),
  major text not null,
  study_level text not null,
  field_slug text not null references fields(slug),
  track_slug text not null references tracks(slug),
  title text not null,
  bio text not null,
  description text not null,
  skills text not null,
  awards text,
  portfolio_url text check (portfolio_url ~ '^https?://'),
  profile_url text check (profile_url ~ '^https?://'),
  consent_version text not null,         -- which privacy text was accepted
  consented_at timestamptz not null default now(),
  submitted_at timestamptz not null default now(),
  check (nomination_type = 'self' or (nominator_name is not null and nominator_contact is not null))
);
create index on nominations (status, submitted_at desc);

-- Files sit in a private bucket and are served through short-lived signed URLs to reviewers only.
create table nomination_files (
  id uuid primary key default gen_random_uuid(),
  nomination_id uuid not null references nominations(id) on delete cascade,
  kind text not null check (kind in ('photo', 'project')),
  storage_path text not null unique,
  mime_type text not null check (mime_type in ('image/jpeg', 'image/png', 'image/webp', 'application/pdf')),
  byte_size integer not null check (byte_size between 1 and 10485760)
);

create table talents (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  nomination_id uuid unique references nominations(id) on delete set null,
  institution_id uuid not null references institutions(id),
  name text not null,
  gender text not null check (gender in ('male', 'female')),
  photo_path text,
  major text not null,
  field_slug text not null references fields(slug),
  specialty text,
  track_slug text not null references tracks(slug),
  achievement_type text not null,
  summary text not null,
  bio text not null,
  highlight text not null,
  skills text[] not null default '{}',
  status publication_status not null default 'draft',
  published_at timestamptz
);
create index on talents (status, track_slug, field_slug);
create index on talents (institution_id);

create table talent_items (              -- achievements, projects, awards and links
  id uuid primary key default gen_random_uuid(),
  talent_id uuid not null references talents(id) on delete cascade,
  kind text not null check (kind in ('achievement', 'project', 'award', 'link')),
  title text not null,
  detail text,
  year smallint,
  url text check (url ~ '^https?://'),
  sort smallint not null default 0
);

create table stories (
  id uuid primary key default gen_random_uuid(),
  slug text not null,
  track_slug text not null references tracks(slug),
  institution_id uuid not null references institutions(id),
  talent_id uuid references talents(id) on delete set null,
  title text not null,
  excerpt text not null,
  body text[] not null,
  status publication_status not null default 'draft',
  unique (track_slug, slug)
);

create table competition_results (
  season smallint not null,
  track_slug text not null references tracks(slug),
  place smallint not null check (place between 1 and 4),
  institution_id uuid not null references institutions(id),
  story_id uuid references stories(id),
  announced_at timestamptz,
  primary key (season, track_slug, place)
);

create table audit_log (
  id bigint generated always as identity primary key,
  actor uuid not null,
  action text not null,
  entity text not null,
  entity_id uuid not null,
  at timestamptz not null default now()
);

-- Row-level security. The API sets app.user_id per transaction and connects as a role without BYPASSRLS.
create function current_staff_role() returns app_role language sql stable security definer set search_path = public as
$$ select role from staff where user_id = nullif(current_setting('app.user_id', true), '')::uuid $$;

alter table nominations enable row level security;
alter table nomination_files enable row level security;
alter table talents enable row level security;
alter table talent_items enable row level security;
alter table stories enable row level security;
alter table staff enable row level security;
alter table audit_log enable row level security;

create policy public_submit on nominations for insert with check (status = 'pending');
create policy staff_read on nominations for select using (current_staff_role() is not null);
create policy staff_update on nominations for update using (current_staff_role() is not null);
create policy admin_delete on nominations for delete using (current_staff_role() = 'admin');
create policy staff_files on nomination_files for select using (current_staff_role() is not null);

create policy public_read on talents for select using (status = 'published' or current_staff_role() is not null);
create policy editors_write on talents for all using (current_staff_role() in ('editor', 'admin'));
create policy public_read on talent_items for select using (exists (select 1 from talents t where t.id = talent_id));
create policy editors_write on talent_items for all using (current_staff_role() in ('editor', 'admin'));
create policy public_read on stories for select using (status = 'published' or current_staff_role() is not null);
create policy editors_write on stories for all using (current_staff_role() in ('editor', 'admin'));

create policy admin_staff on staff for all using (current_staff_role() = 'admin');
create policy admin_audit on audit_log for select using (current_staff_role() = 'admin');
