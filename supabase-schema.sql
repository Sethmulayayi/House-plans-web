-- Expertise House Plans: Supabase database schema
-- Run this in Supabase Dashboard > SQL Editor.

create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  first_name text,
  last_name text,
  phone_country_code text,
  phone text,
  email text,
  account_type text not null default 'Buyer' check (account_type in ('Buyer', 'Plan seller', 'Designer')),
  verification_status text not null default 'pending' check (verification_status in ('pending', 'verified', 'rejected')),
  designer_firm text,
  designer_registration text,
  designer_portfolio text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  product_type text not null,
  style text not null,
  price numeric(12, 2) not null check (price > 0),
  floors integer not null check (floors >= 1),
  bedrooms integer not null check (bedrooms >= 0),
  bathrooms integer not null check (bathrooms >= 0),
  plot_length numeric(12, 2) check (plot_length > 0),
  plot_width numeric(12, 2) check (plot_width > 0),
  description text,
  council_verification_url text,
  image_url text,
  plan_file_urls text[] not null default '{}',
  formats text[] not null default '{}',
  verification_status text not null default 'pending' check (verification_status in ('pending', 'verified', 'rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.listings
  add column if not exists council_verification_url text;

create table if not exists public.saved_plans (
  user_id uuid not null references public.profiles(id) on delete cascade,
  listing_id uuid not null references public.listings(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, listing_id)
);

create table if not exists public.plan_ratings (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete set null,
  rating smallint not null check (rating between 1 and 5),
  created_at timestamptz not null default now(),
  unique (listing_id, user_id)
);

create table if not exists public.purchases (
  id uuid primary key default gen_random_uuid(),
  buyer_id uuid not null references public.profiles(id) on delete cascade,
  listing_id uuid references public.listings(id) on delete set null,
  plan_title text not null,
  amount numeric(12, 2) not null,
  payment_method text,
  seller_amount numeric(12, 2) not null,
  platform_amount numeric(12, 2) not null,
  status text not null default 'pending' check (status in ('pending', 'completed', 'refunded')),
  created_at timestamptz not null default now()
);

create table if not exists public.designer_verifications (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  identity_document_url text,
  qualification_document_url text,
  portfolio_url text,
  status text not null default 'pending' check (status in ('pending', 'verified', 'rejected')),
  review_notes text,
  submitted_at timestamptz not null default now(),
  reviewed_at timestamptz
);

create table if not exists public.site_reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  display_name text not null,
  rating smallint not null check (rating between 1 and 5),
  message text not null check (length(message) between 1 and 2000),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

create index if not exists listings_owner_id_idx on public.listings(owner_id);
create index if not exists listings_verification_status_idx on public.listings(verification_status);
create index if not exists listings_public_catalog_idx
  on public.listings(created_at desc, id desc)
  where verification_status = 'verified';
create index if not exists purchases_buyer_id_idx on public.purchases(buyer_id);
create index if not exists plan_ratings_listing_id_idx on public.plan_ratings(listing_id);
create index if not exists site_reviews_public_idx on public.site_reviews(created_at desc) where status = 'approved';

create or replace function public.keep_listing_verification_moderated()
returns trigger language plpgsql
set search_path = public
as $$
begin
  if auth.role() = 'authenticated'
    and coalesce(auth.jwt()->'app_metadata'->>'role', '') <> 'admin'
  then
    new.verification_status := 'pending';
  end if;
  return new;
end;
$$;

drop trigger if exists listings_verification_guard on public.listings;
create trigger listings_verification_guard
before insert or update on public.listings
for each row execute function public.keep_listing_verification_moderated();

create or replace function public.keep_designer_verification_pending()
returns trigger language plpgsql
set search_path = public
as $$
begin
  if auth.role() = 'authenticated' then
    new.status := 'pending';
    new.review_notes := null;
    new.reviewed_at := null;
  end if;
  return new;
end;
$$;

drop trigger if exists designer_verification_guard on public.designer_verifications;
create trigger designer_verification_guard
before insert or update on public.designer_verifications
for each row execute function public.keep_designer_verification_pending();

create or replace function public.handle_updated_at()
returns trigger language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_updated_at on public.profiles;
create trigger profiles_updated_at
before update on public.profiles
for each row execute function public.handle_updated_at();

drop trigger if exists listings_updated_at on public.listings;
create trigger listings_updated_at
before update on public.listings
for each row execute function public.handle_updated_at();

create or replace function public.handle_new_user()
returns trigger language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (
    id,
    first_name,
    last_name,
    phone_country_code,
    phone,
    email,
    account_type,
    designer_firm,
    designer_registration,
    designer_portfolio
  )
  values (
    new.id,
    new.raw_user_meta_data ->> 'first_name',
    new.raw_user_meta_data ->> 'last_name',
    new.raw_user_meta_data ->> 'phone_country_code',
    new.raw_user_meta_data ->> 'phone',
    new.email,
    case
      when new.raw_user_meta_data ->> 'account_type' in ('Buyer', 'Plan seller', 'Designer')
        then new.raw_user_meta_data ->> 'account_type'
      else 'Buyer'
    end,
    new.raw_user_meta_data ->> 'designer_firm',
    new.raw_user_meta_data ->> 'designer_registration',
    new.raw_user_meta_data ->> 'designer_portfolio'
  )
  on conflict (id) do update set email = excluded.email;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.listings enable row level security;
alter table public.saved_plans enable row level security;
alter table public.plan_ratings enable row level security;
alter table public.purchases enable row level security;
alter table public.designer_verifications enable row level security;
alter table public.site_reviews enable row level security;

drop policy if exists "Public profiles are readable" on public.profiles;
drop policy if exists "Users read their profile" on public.profiles;
drop policy if exists "Users update their profile" on public.profiles;
create policy "Users read their profile" on public.profiles
for select to authenticated using (auth.uid() = id);

drop policy if exists "Users insert their profile" on public.profiles;

drop policy if exists "Verified listings are public" on public.listings;
create policy "Verified listings are public" on public.listings
for select using (verification_status = 'verified' or owner_id = auth.uid());

drop policy if exists "Owners insert listings" on public.listings;
create policy "Owners insert listings" on public.listings
for insert to authenticated
with check (auth.uid() = owner_id and verification_status = 'pending');

drop policy if exists "Owners update listings" on public.listings;
create policy "Owners update listings" on public.listings
for update using (auth.uid() = owner_id)
with check (auth.uid() = owner_id);

drop policy if exists "Owners delete listings" on public.listings;
create policy "Owners delete listings" on public.listings
for delete using (auth.uid() = owner_id);

drop policy if exists "Admins manage listings" on public.listings;
create policy "Admins manage listings" on public.listings
for all to authenticated
using (coalesce(auth.jwt()->'app_metadata'->>'role', '') = 'admin')
with check (coalesce(auth.jwt()->'app_metadata'->>'role', '') = 'admin');

drop policy if exists "Users manage saved plans" on public.saved_plans;
create policy "Users manage saved plans" on public.saved_plans
for all using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Ratings are public" on public.plan_ratings;
create policy "Ratings are public" on public.plan_ratings
for select using (true);

drop policy if exists "Users insert ratings" on public.plan_ratings;
create policy "Users insert ratings" on public.plan_ratings
for insert to authenticated
with check (auth.uid() = user_id);

drop policy if exists "Users update their ratings" on public.plan_ratings;
create policy "Users update their ratings" on public.plan_ratings
for update using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users view purchases" on public.purchases;
create policy "Users view purchases" on public.purchases
for select using (auth.uid() = buyer_id);

drop policy if exists "Users create purchases" on public.purchases;
create policy "Users create purchases" on public.purchases
for insert to authenticated
with check (
  auth.uid() = buyer_id
  and status = 'pending'
  and amount > 0
  and seller_amount = round(amount * 0.8, 2)
  and platform_amount = amount - seller_amount
  and (
    listing_id is null
    or exists (
      select 1
      from public.listings
      where listings.id = purchases.listing_id
        and listings.verification_status = 'verified'
        and listings.price = purchases.amount
    )
  )
);

drop policy if exists "Users view verification applications" on public.designer_verifications;
create policy "Users view verification applications" on public.designer_verifications
for select using (auth.uid() = profile_id);

drop policy if exists "Users submit verification applications" on public.designer_verifications;
create policy "Users submit verification applications" on public.designer_verifications
for insert to authenticated
with check (auth.uid() = profile_id);

drop policy if exists "Public can read approved site reviews" on public.site_reviews;
create policy "Public can read approved site reviews" on public.site_reviews
for select using (status = 'approved');

drop policy if exists "Users submit pending site reviews" on public.site_reviews;
create policy "Users submit pending site reviews" on public.site_reviews
for insert to authenticated
with check (auth.uid() = user_id and status = 'pending');

drop policy if exists "Users delete their pending site reviews" on public.site_reviews;
create policy "Users delete their pending site reviews" on public.site_reviews
for delete to authenticated
using (auth.uid() = user_id and status = 'pending');

insert into storage.buckets (id, name, public)
values
  ('listing-images', 'listing-images', true),
  ('plan-files', 'plan-files', false),
  ('verification-documents', 'verification-documents', false)
on conflict (id) do update set public = excluded.public;

drop policy if exists "Public can read listing images" on storage.objects;
create policy "Public can read listing images" on storage.objects
for select using (bucket_id = 'listing-images');

drop policy if exists "Owners upload listing images" on storage.objects;
create policy "Owners upload listing images" on storage.objects
for insert to authenticated
with check (
  bucket_id = 'listing-images'
  and (storage.foldername(name))[1] = auth.uid()::text
);

drop policy if exists "Owners update listing images" on storage.objects;
create policy "Owners update listing images" on storage.objects
for update to authenticated
using (bucket_id = 'listing-images' and (storage.foldername(name))[1] = auth.uid()::text)
with check (bucket_id = 'listing-images' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "Owners delete listing images" on storage.objects;
create policy "Owners delete listing images" on storage.objects
for delete to authenticated
using (bucket_id = 'listing-images' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "Owners upload plan files" on storage.objects;
create policy "Owners upload plan files" on storage.objects
for insert to authenticated
with check (
  bucket_id = 'plan-files'
  and (storage.foldername(name))[1] = auth.uid()::text
  and exists (
    select 1 from public.listings
    where listings.id::text = (storage.foldername(name))[2]
      and listings.owner_id = auth.uid()
  )
);

drop policy if exists "Owners and buyers read plan files" on storage.objects;
create policy "Owners and buyers read plan files" on storage.objects
for select to authenticated
using (
  bucket_id = 'plan-files'
  and (
    (storage.foldername(name))[1] = auth.uid()::text
    or exists (
      select 1 from public.purchases
      where purchases.buyer_id = auth.uid()
        and purchases.listing_id::text = (storage.foldername(name))[2]
        and purchases.status = 'completed'
    )
  )
);

drop policy if exists "Owners update plan files" on storage.objects;
create policy "Owners update plan files" on storage.objects
for update to authenticated
using (bucket_id = 'plan-files' and (storage.foldername(name))[1] = auth.uid()::text)
with check (bucket_id = 'plan-files' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "Owners delete plan files" on storage.objects;
create policy "Owners delete plan files" on storage.objects
for delete to authenticated
using (bucket_id = 'plan-files' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "Owners manage verification documents" on storage.objects;
create policy "Owners manage verification documents" on storage.objects
for all to authenticated
using (
  bucket_id = 'verification-documents'
  and (storage.foldername(name))[1] = auth.uid()::text
)
with check (
  bucket_id = 'verification-documents'
  and (storage.foldername(name))[1] = auth.uid()::text
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
  select coalesce(
    auth.jwt() -> 'app_metadata' ->> 'role' = 'admin',
    false
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

drop policy if exists "Admins read profiles" on public.profiles;
create policy "Admins read profiles" on public.profiles
for select to authenticated using (public.is_admin());

drop policy if exists "Admins manage listings" on public.listings;
create policy "Admins manage listings" on public.listings
for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admins read saved plans" on public.saved_plans;
create policy "Admins read saved plans" on public.saved_plans
for select to authenticated using (public.is_admin());

drop policy if exists "Admins read plan ratings" on public.plan_ratings;
create policy "Admins read plan ratings" on public.plan_ratings
for select to authenticated using (public.is_admin());

drop policy if exists "Admins read purchases" on public.purchases;
create policy "Admins read purchases" on public.purchases
for select to authenticated using (public.is_admin());

drop policy if exists "Admins manage designer verifications" on public.designer_verifications;
create policy "Admins manage designer verifications" on public.designer_verifications
for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admins manage site reviews" on public.site_reviews;
create policy "Admins manage site reviews" on public.site_reviews
for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admins read verification documents" on storage.objects;
create policy "Admins read verification documents" on storage.objects
for select to authenticated using (
  bucket_id = 'verification-documents'
  and public.is_admin()
);
