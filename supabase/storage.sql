-- Create the private Fable PDF bucket.
-- This script only touches the fable-pdfs bucket. It does not change other
-- buckets, the public schema, or any other application schema.
--
-- Access model: the Next.js server uses the service role key to issue signed
-- upload and download URLs, download files for processing, and delete objects.
-- No storage policies are added, so anon and authenticated roles stay denied
-- by default and other buckets are unaffected.

insert into storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
values (
  'fable-pdfs',
  'fable-pdfs',
  false,
  4194304,
  array['application/pdf']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;
