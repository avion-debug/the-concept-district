create table if not exists submissions (
  id bigserial primary key,
  name text not null,
  email text not null,
  district text not null,
  topic text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists submissions_email_created_idx
  on submissions (email, created_at desc);
