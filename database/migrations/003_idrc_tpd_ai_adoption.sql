-- Migration 003: reframe IDRC case study around TPD and teacher AI adoption
--
-- Runtime overlay in lib/idrcDisplay.ts already applies this on fetch.
-- Apply here so the database matches the public list.
--
-- Apply: Supabase Dashboard → SQL Editor → paste → Run (once per project).

BEGIN;

UPDATE public.projects
SET
  category = 'TPD & Teacher AI Adoption',
  project_type = 'TPD Research',
  description = 'IDRC-funded Co-PI research on what drives secondary STM teachers to adopt digital tools and AI in Bangladesh and South/Southeast Asia, with TPD-centered frameworks and a platform for assessing teacher-facing EdTech.',
  situation = 'Teacher-training systems and ministries in South and Southeast Asia lacked evidence on internal and external factors shaping secondary science, technology, and mathematics (STM) teachers’ use of digital tools and AI, and had no shared way to assess TPD-oriented EdTech.',
  task = '- Led Bangladesh research on teacher professional development (TPD) and AI adoption among secondary STM teachers.
- Designed assessment frameworks with teachers as a primary stakeholder group, including continuous professional development and classroom-preparation tools.
- Prototyped a platform for teachers, policymakers, and vendors to evaluate teacher-facing EdTech against those frameworks.',
  result = 'TPD and teacher-AI-adoption research ongoing across the EmpowerED cohort; assessment platform prototyped for evaluating teacher-facing EdTech.',
  tags = ARRAY['TPD','teacher professional development','AI adoption','STM teachers','EdTech','IDRC']::text[],
  contributions = '[
    {"type":"Research","contribution":"Studying internal and external factors that shape secondary STM teachers’ digital-tool and AI adoption in Bangladesh.","value_chain_position":"upstream"},
    {"type":"TPD Frameworks","contribution":"Designed teacher-professional-development assessment criteria for CPD, classroom preparation, and related teacher-facing EdTech.","value_chain_position":"upstream"},
    {"type":"Tech Platform","contribution":"Prototyped a multi-stakeholder platform so teachers, policymakers, and vendors can evaluate TPD-oriented EdTech.","value_chain_position":"downstream"}
  ]'::jsonb,
  key_results = '[
    {"label":"Research focus","value":"Secondary STM teachers","category":"TPD","description":"Internal and external factors influencing digital tools and AI adoption in Bangladesh, within the SA/SEA EmpowerED cohort."},
    {"label":"Geography","value":"SA / SEA","category":"Scale","description":"Bangladesh lead; cohort also includes Sri Lanka, Vietnam, Cambodia, and the Philippines."},
    {"label":"Current status","value":"Research ongoing","category":"Development","description":"Field evidence and TPD/AI-adoption analysis still in progress."}
  ]'::jsonb
WHERE id = '2ac37748-ee57-45ea-87c4-9daf580e0c58';

COMMIT;
