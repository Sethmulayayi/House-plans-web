# Supabase setup

## 1. Create a Supabase project

Create a project at https://supabase.com/dashboard. The database password is separate from the public browser configuration and should be stored securely.

## 2. Run the database schema

Open **SQL Editor** in Supabase, paste the contents of `supabase-schema.sql`, and run it.

This creates:

- `profiles`
- `listings`
- `saved_plans`
- `plan_ratings`
- `site_reviews`
- `purchases`
- `designer_verifications`
- Storage buckets for listing images, plan files, and verification documents
- Row Level Security policies for authenticated owners and buyers

The marketplace reads verified listings in pages of 12, ordered newest first. The schema includes a matching partial index so the public catalog does not need to load every listing into the browser at once. Search and filters run against Supabase when its public configuration is present. Profiles are private to their owner; only approved site reviews and verified listings are public. Seller listings are forced to `pending` until a trusted reviewer changes their status.

The schema includes owner-scoped Storage policies. Listing images use paths under `<user-id>/<listing-id>.jpg`; plan files use `<user-id>/<listing-id>/<file-id>.<extension>`. Private plan files are readable by their owner and by buyers with a completed purchase. User-submitted listing and designer-verification statuses are forced to `pending`; a trusted reviewer must change them through a privileged admin workflow.

Site review submissions are stored as `pending` and only approved reviews are public. A trusted reviewer must approve reviews and listings through a privileged admin workflow; do not expose a service-role key in the browser.

## 3. Add the public credentials

Open **Project Settings > API** and copy:

- Project URL
- `anon` public key

Add them to `supabase-config.js`:

```js
window.edpSupabaseConfig = {
  url: "https://YOUR-PROJECT-ID.supabase.co",
  anonKey: "YOUR-ANON-PUBLIC-KEY",
};
```

Do not use the `service_role` key in this file or in browser code.

## 4. Configure Supabase Auth

In **Authentication > URL Configuration**:

- Set the Site URL to the deployed website URL.
- Add local development URL `http://127.0.0.1:4174` if you test locally.

Email/password authentication is required for cloud accounts. Cloud registration currently requires an email address; phone-only registration is not enabled. The browser-local account demo is intended only for local development.

## 5. Assign an administrator

Create the account normally, then run this in the **Supabase SQL Editor**, replacing the email:

```sql
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
where email = 'ADMIN_EMAIL@example.com';
```

The administrator must sign out and sign back in to receive the updated role in their session. Open `?page=admin` after signing in. The table view is protected by Supabase RLS and is also hidden from regular account and navigation UI.

Never add a `role: "admin"` setting to `raw_user_meta_data` or browser code. It must be stored in `raw_app_meta_data`, which users cannot normally modify themselves.

## 6. Payment confirmation and file delivery

Checkout creates a pending purchase request and opens WhatsApp for payment coordination. There is no payment-provider integration yet. A trusted operator must verify payment and update the purchase to `completed` using a secure admin workflow before the buyer can access files. The browser cannot mark a purchase completed. Keep this manual process until a payment provider and server-side webhook or verified admin workflow is implemented.

Do not set a purchase to `completed` based only on a client message or screenshot. Use provider records or another independently verified process.

## 7. Storage policies

The schema creates buckets and owner/purchase-scoped policies. Review the policies in **Storage > Policies** after applying the SQL:

- `listing-images`: public read; authenticated owner upload/update/delete.
- `plan-files`: authenticated buyer or listing owner read; authenticated owner upload/delete.
- `verification-documents`: owner-only read/write; admin/reviewer access only through a server policy or dashboard.

Never make verification documents public. The current website upload form does not yet upload designer identity or qualification documents to this bucket.
