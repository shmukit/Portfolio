-- Migration 002: portfolio display fixes (roles + flagship order)
--
-- Runtime overlays in lib/displayProjects.ts already apply these on fetch.
-- Apply here so the database matches the public list.
--
-- Apply: Supabase Dashboard → SQL Editor → paste → Run (once per project).

BEGIN;

UPDATE public.projects
SET role = 'Consultant'
WHERE id = '35acac9a-c75b-4f11-a023-78d238accf08'
  AND role = 'Consulant';

UPDATE public.projects
SET role = 'Consultant & Co-PI'
WHERE id = '2ac37748-ee57-45ea-87c4-9daf580e0c58'
  AND role = 'Consultant X Co-PI';

UPDATE public.projects
SET order_index = 1
WHERE id = 'e40c2d0c-5918-4f01-8c25-54457d1c3d35';

UPDATE public.projects
SET order_index = 2
WHERE id = '01e24e49-8441-433d-8acd-f66bae37f315';

UPDATE public.projects
SET order_index = 3
WHERE id = '9f618897-9168-43ad-bafd-585d1bb68f31';

UPDATE public.projects
SET order_index = 4
WHERE id = '94668852-c4da-4d92-85ea-9e275e1ef3e4';

COMMIT;
