-- Client portal for Cytron's weekly social service.
--
-- Do not apply this from a deploy, and do not run it against production until
-- Thiago has reviewed the pull request. Run it once in the Supabase SQL editor
-- for the cytronai.com project (or `supabase db push` against that project
-- when you are ready). It is idempotent: policies are dropped and recreated,
-- and the bucket insert updates the existing row.
--
-- Creates
--   public.content_submissions          one row per client per week
--   public.content_submission_media     files that belong to that row
--   public.scheduled_posts              drafts the client can approve
--   storage bucket client-content       PRIVATE. Not readable without a session
--                                       or a short-lived signed URL.
--
-- Who can see what
--   A signed-in client (role authenticated) can read and write only rows whose
--   client_id equals auth.uid(), and only objects under
--   client-content/<their user id>/...
--   Anonymous users have no grants and no policies.
--   The service role, used by the staff screens, bypasses row level security.
--   Clients cannot insert drafts, edit captions, or mark a post published.
--   Clients cannot change a submission's status. Staff do that with the
--   service role.
--
-- After it succeeds, confirm in Storage:
--   1. Bucket id client-content exists and Public is off.
--   2. File size limit is 209715200 (200 MB).
--   3. Allowed MIME types are image/jpeg, image/png, image/heic, image/heif,
--      video/mp4, video/quicktime.
--   If the bucket insert is rejected, create that private bucket in the
--   dashboard with the same id and limits, then run this file again so the
--   policies are applied.
--
-- No sample rows are inserted. The portal shows labelled examples in the
-- browser until real drafts exist. Optional demo rows live in
-- supabase/seeds/client_portal_examples.sql and are fully commented out.

create table if not exists public.content_submissions (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references auth.users (id) on delete cascade,
  week_start date not null,
  narrative text not null,
  notes text not null default '',
  preferred_days text[] not null default '{}',
  status text not null default 'received',
  created_at timestamptz not null default pg_catalog.now(),
  updated_at timestamptz not null default pg_catalog.now(),
  constraint content_submissions_narrative_len check (char_length(narrative) between 10 and 4000),
  constraint content_submissions_notes_len check (char_length(notes) <= 1000),
  constraint content_submissions_status_known check (status in ('received', 'in_review', 'scheduled', 'published')),
  constraint content_submissions_days_known check (
    preferred_days <@ array['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']::text[]
  )
);

create unique index if not exists content_submissions_client_week_uidx
  on public.content_submissions (client_id, week_start);

create index if not exists content_submissions_client_created_idx
  on public.content_submissions (client_id, created_at desc);

create table if not exists public.content_submission_media (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid not null references public.content_submissions (id) on delete cascade,
  client_id uuid not null references auth.users (id) on delete cascade,
  storage_path text not null,
  file_name text not null,
  mime_type text not null,
  size_bytes bigint not null,
  kind text not null,
  created_at timestamptz not null default pg_catalog.now(),
  constraint content_submission_media_path_key unique (storage_path),
  constraint content_submission_media_size check (size_bytes > 0 and size_bytes <= 209715200),
  constraint content_submission_media_kind check (kind in ('image', 'video')),
  constraint content_submission_media_name_len check (char_length(file_name) between 1 and 240),
  constraint content_submission_media_path_owned check (
    storage_path like (client_id::text || '/%')
    and storage_path !~ '\.\.'
    and storage_path !~ '//'
  )
);

create index if not exists content_submission_media_client_idx
  on public.content_submission_media (client_id);

create index if not exists content_submission_media_submission_idx
  on public.content_submission_media (submission_id);

create table if not exists public.scheduled_posts (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references auth.users (id) on delete cascade,
  caption text not null,
  hashtags text[] not null default '{}',
  preview_label text,
  preview_path text,
  platforms text[] not null,
  status text not null default 'draft',
  scheduled_for timestamptz,
  is_sample boolean not null default false,
  client_feedback text,
  tiktok_privacy text,
  tiktok_allow_comment boolean not null default false,
  tiktok_allow_duet boolean not null default false,
  tiktok_allow_stitch boolean not null default false,
  tiktok_commercial boolean not null default false,
  tiktok_brand_organic boolean not null default false,
  tiktok_branded_content boolean not null default false,
  tiktok_consent boolean not null default false,
  reviewed_at timestamptz,
  created_at timestamptz not null default pg_catalog.now(),
  updated_at timestamptz not null default pg_catalog.now(),
  constraint scheduled_posts_caption_len check (char_length(caption) between 1 and 4000),
  constraint scheduled_posts_platforms_known check (
    cardinality(platforms) > 0
    and platforms <@ array['tiktok', 'instagram', 'facebook']::text[]
  ),
  constraint scheduled_posts_status_known check (
    status in ('draft', 'changes_requested', 'approved', 'published')
  ),
  constraint scheduled_posts_privacy_known check (
    tiktok_privacy is null
    or tiktok_privacy in ('public', 'friends', 'followers', 'only_me')
  ),
  constraint scheduled_posts_feedback_len check (
    client_feedback is null or char_length(client_feedback) <= 2000
  )
);

create index if not exists scheduled_posts_client_status_idx
  on public.scheduled_posts (client_id, status, scheduled_for);

-- Clients must not rewrite a draft or publish it themselves.
create or replace function public.portal_guard_scheduled_post()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if current_user in ('service_role', 'postgres', 'supabase_admin')
     or coalesce(auth.jwt() ->> 'role', '') = 'service_role'
  then
    new.updated_at := pg_catalog.now();
    return new;
  end if;

  if old.is_sample then
    raise exception 'example posts cannot be updated';
  end if;

  if new.client_id is distinct from old.client_id
     or new.caption is distinct from old.caption
     or new.hashtags is distinct from old.hashtags
     or new.preview_label is distinct from old.preview_label
     or new.preview_path is distinct from old.preview_path
     or new.platforms is distinct from old.platforms
     or new.is_sample is distinct from old.is_sample
     or new.scheduled_for is distinct from old.scheduled_for
     or new.created_at is distinct from old.created_at
  then
    raise exception 'clients cannot edit post content';
  end if;

  if old.status = 'published'
     or new.status = 'published'
     or (new.status = 'draft' and old.status is distinct from 'draft')
  then
    raise exception 'invalid status';
  end if;

  if new.status not in ('draft', 'changes_requested', 'approved') then
    raise exception 'invalid status';
  end if;

  if not new.tiktok_commercial then
    new.tiktok_brand_organic := false;
    new.tiktok_branded_content := false;
  end if;

  if new.status = 'approved' and 'tiktok' = any (old.platforms) then
    if new.tiktok_privacy is null
       or new.tiktok_privacy not in ('public', 'friends', 'followers', 'only_me')
    then
      raise exception 'privacy is required';
    end if;
    if new.tiktok_consent is distinct from true then
      raise exception 'consent is required';
    end if;
    if new.tiktok_commercial and not new.tiktok_brand_organic and not new.tiktok_branded_content then
      raise exception 'commercial type is required';
    end if;
    if new.tiktok_branded_content and new.tiktok_privacy = 'only_me' then
      raise exception 'branded content cannot be private';
    end if;
  end if;

  new.updated_at := pg_catalog.now();
  return new;
end;
$$;

drop trigger if exists scheduled_posts_guard on public.scheduled_posts;
create trigger scheduled_posts_guard
  before update on public.scheduled_posts
  for each row execute function public.portal_guard_scheduled_post();

create or replace function public.portal_guard_submission()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if current_user in ('service_role', 'postgres', 'supabase_admin')
     or coalesce(auth.jwt() ->> 'role', '') = 'service_role'
  then
    new.updated_at := pg_catalog.now();
    return new;
  end if;

  if new.client_id is distinct from old.client_id
     or new.week_start is distinct from old.week_start
     or new.created_at is distinct from old.created_at
     or new.status is distinct from old.status
  then
    raise exception 'clients cannot change ownership or status';
  end if;

  if old.status not in ('received', 'in_review') then
    raise exception 'this week is locked';
  end if;

  new.updated_at := pg_catalog.now();
  return new;
end;
$$;

drop trigger if exists content_submissions_guard on public.content_submissions;
create trigger content_submissions_guard
  before update on public.content_submissions
  for each row execute function public.portal_guard_submission();

revoke all on function public.portal_guard_scheduled_post() from public, anon;
revoke all on function public.portal_guard_submission() from public, anon;
grant execute on function public.portal_guard_scheduled_post() to authenticated, service_role;
grant execute on function public.portal_guard_submission() to authenticated, service_role;

alter table public.content_submissions enable row level security;
alter table public.content_submission_media enable row level security;
alter table public.scheduled_posts enable row level security;

alter table public.content_submissions force row level security;
alter table public.content_submission_media force row level security;
alter table public.scheduled_posts force row level security;

drop policy if exists content_submissions_select_own on public.content_submissions;
create policy content_submissions_select_own
  on public.content_submissions
  for select
  to authenticated
  using (client_id = (select auth.uid()));

drop policy if exists content_submissions_insert_own on public.content_submissions;
create policy content_submissions_insert_own
  on public.content_submissions
  for insert
  to authenticated
  with check (client_id = (select auth.uid()));

drop policy if exists content_submissions_update_own on public.content_submissions;
create policy content_submissions_update_own
  on public.content_submissions
  for update
  to authenticated
  using (client_id = (select auth.uid()))
  with check (client_id = (select auth.uid()));

drop policy if exists content_submission_media_select_own on public.content_submission_media;
create policy content_submission_media_select_own
  on public.content_submission_media
  for select
  to authenticated
  using (client_id = (select auth.uid()));

drop policy if exists content_submission_media_insert_own on public.content_submission_media;
create policy content_submission_media_insert_own
  on public.content_submission_media
  for insert
  to authenticated
  with check (
    client_id = (select auth.uid())
    and exists (
      select 1
      from public.content_submissions as submission
      where submission.id = submission_id
        and submission.client_id = (select auth.uid())
    )
  );

drop policy if exists content_submission_media_delete_own on public.content_submission_media;
create policy content_submission_media_delete_own
  on public.content_submission_media
  for delete
  to authenticated
  using (
    client_id = (select auth.uid())
    and exists (
      select 1
      from public.content_submissions as submission
      where submission.id = submission_id
        and submission.client_id = (select auth.uid())
        and submission.status in ('received', 'in_review')
    )
  );

-- Drafts are inserted by the service role. Clients can read and review only.
drop policy if exists scheduled_posts_select_own on public.scheduled_posts;
create policy scheduled_posts_select_own
  on public.scheduled_posts
  for select
  to authenticated
  using (client_id = (select auth.uid()));

drop policy if exists scheduled_posts_update_own on public.scheduled_posts;
create policy scheduled_posts_update_own
  on public.scheduled_posts
  for update
  to authenticated
  using (client_id = (select auth.uid()) and is_sample = false)
  with check (client_id = (select auth.uid()) and is_sample = false);

revoke all on table public.content_submissions from public, anon;
revoke all on table public.content_submission_media from public, anon;
revoke all on table public.scheduled_posts from public, anon;

grant select, insert, update on table public.content_submissions to authenticated;
grant select, insert, delete on table public.content_submission_media to authenticated;
grant select, update on table public.scheduled_posts to authenticated;

grant select, insert, update, delete on table public.content_submissions to service_role;
grant select, insert, update, delete on table public.content_submission_media to service_role;
grant select, insert, update, delete on table public.scheduled_posts to service_role;

revoke truncate, trigger, references on
  public.content_submissions,
  public.content_submission_media,
  public.scheduled_posts
from public, anon, authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'client-content',
  'client-content',
  false,
  209715200,
  array['image/jpeg', 'image/png', 'image/heic', 'image/heif', 'video/mp4', 'video/quicktime']
)
on conflict (id) do update
set
  public = false,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists client_content_insert_own on storage.objects;
create policy client_content_insert_own
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'client-content'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and name !~ '\.\.'
  );

drop policy if exists client_content_select_own on storage.objects;
create policy client_content_select_own
  on storage.objects
  for select
  to authenticated
  using (
    bucket_id = 'client-content'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists client_content_delete_own on storage.objects;
create policy client_content_delete_own
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'client-content'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );
