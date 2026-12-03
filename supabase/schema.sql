-- CopyCraft AI: Contact Enquiries Table & Row Level Security
create table if not exists public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text,
  business_name text,
  business_category text,
  website_url text,
  enquiry_type text not null,
  subject text not null,
  message text not null,
  status text not null default 'New' check (status in ('New', 'In Progress', 'Resolved')),
  created_at timestamptz not null default now()
);

alter table public.contact_enquiries enable row level security;

-- Allow public visitors to submit new enquiries
create policy "Allow public insert on contact_enquiries"
  on public.contact_enquiries
  for insert
  to anon, authenticated
  with check (true);

-- Deny public SELECT/UPDATE/DELETE (only service_role key on server can read/update)
