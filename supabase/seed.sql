-- Logic Break Solutions CMS — Initial Authentic Company Seed
-- Contains ONLY existing supplied Logic Break Solutions website content.

-- 1. Company Settings (Singleton)
insert into public.company_settings (
  singleton_guard,
  company_name,
  short_name,
  tagline,
  company_description,
  copyright_text,
  site_url,
  official_email,
  contact_number,
  whatsapp_number,
  operating_location,
  track_record_summary,
  contact_description,
  nav_links,
  footer_columns
) values (
  true,
  'Logic Break Solutions',
  'Logic Break',
  'BREAKING LIMITS. BUILDING INTELLIGENCE.',
  'Transforming ambitious ideas into intelligent digital solutions. From next-generation AI systems to scalable software products, we build technology that moves businesses forward.',
  '© 2026 LOGIC BREAK SOLUTIONS. All Rights Reserved.',
  'https://logicbreaksolutions.example',
  'logicbreaksolutions@gmail.com',
  '+91 6369959510',
  '+91 6369959510',
  'India // Global Clients',
  'Founded: 22 August 2026 · 50+ Completed Projects',
  'Reach out via official email (logicbreaksolutions@gmail.com) or WhatsApp & phone (+91 6369959510).',
  '[
    { "label": "Home", "href": "/" },
    {
      "label": "Services",
      "href": "/services",
      "children": [
        { "label": "Software & Product Development", "href": "/services/software-development", "description": "Web, mobile, desktop, and SaaS development." },
        { "label": "AI & Intelligent Automation", "href": "/services/ai-solutions", "description": "Scalable AI solutions and AI agent automation." },
        { "label": "Academic & Project Solutions", "href": "/services/academic-projects", "description": "Technical project builds and academic guidance." },
        { "label": "Creative & Digital Growth", "href": "/services/digital-creative", "description": "UI/UX design and digital growth workflows." }
      ]
    },
    { "label": "Projects", "href": "/projects" },
    { "label": "Industries", "href": "/industries" },
    { "label": "About", "href": "/about" },
    { "label": "Insights", "href": "/insights" }
  ]'::jsonb,
  '[
    {
      "heading": "Services",
      "links": [
        { "label": "All Services", "href": "/services" },
        { "label": "Software & Product Development", "href": "/services/software-development" },
        { "label": "AI & Intelligent Automation", "href": "/services/ai-solutions" },
        { "label": "Academic & Project Solutions", "href": "/services/academic-projects" },
        { "label": "Creative & Digital Growth", "href": "/services/digital-creative" }
      ]
    },
    {
      "heading": "Company",
      "links": [
        { "label": "About Us", "href": "/about" },
        { "label": "Projects", "href": "/projects" },
        { "label": "Industries", "href": "/industries" },
        { "label": "Insights", "href": "/insights" },
        { "label": "Careers", "href": "/careers" }
      ]
    },
    {
      "heading": "Connect",
      "links": [
        { "label": "Contact", "href": "/contact" }
      ]
    }
  ]'::jsonb
)
on conflict (singleton_guard) do update set
  company_name = excluded.company_name,
  short_name = excluded.short_name,
  tagline = excluded.tagline,
  company_description = excluded.company_description,
  copyright_text = excluded.copyright_text,
  official_email = excluded.official_email,
  contact_number = excluded.contact_number,
  whatsapp_number = excluded.whatsapp_number,
  operating_location = excluded.operating_location,
  track_record_summary = excluded.track_record_summary,
  contact_description = excluded.contact_description,
  nav_links = excluded.nav_links,
  footer_columns = excluded.footer_columns;

-- 2. Six Supplied Projects
insert into public.projects (
  number, slug, title, category, short_description, full_description,
  capabilities, tech_stack, thumbnail_url, visual_fallback, image_alt,
  status, is_featured, display_order
) values
  (
    '01',
    'ai-autonomous-seo-website-analyzer',
    'AI-Powered Autonomous SEO Website Analyzer',
    'AI',
    null,
    null,
    '[]'::jsonb,
    '[]'::jsonb,
    null,
    '/images/illustrations/ai-automation.svg',
    'AI-Powered Autonomous SEO Website Analyzer illustration',
    'published',
    true,
    1
  ),
  (
    '02',
    'ai-finance-invoice-automation-saas',
    'AI Finance & Invoice Automation SaaS',
    'SaaS',
    null,
    null,
    '[]'::jsonb,
    '[]'::jsonb,
    null,
    '/images/illustrations/software-development.svg',
    'AI Finance & Invoice Automation SaaS illustration',
    'published',
    true,
    2
  ),
  (
    '03',
    'ai-mobile-chatbot-assistant',
    'AI Mobile Chatbot Assistant',
    'Mobile',
    null,
    null,
    '[]'::jsonb,
    '[]'::jsonb,
    null,
    '/images/illustrations/software-development.svg',
    'AI Mobile Chatbot Assistant illustration',
    'published',
    true,
    3
  ),
  (
    '04',
    'ai-voice-agent-customer-support',
    'AI-Based Voice Agent Customer Support',
    'AI',
    null,
    null,
    '[]'::jsonb,
    '[]'::jsonb,
    null,
    '/images/illustrations/ai-automation.svg',
    'AI-Based Voice Agent Customer Support illustration',
    'published',
    true,
    4
  ),
  (
    '05',
    'customized-enterprise-websites-platforms',
    'Customized Enterprise Websites & Platforms',
    'Web',
    null,
    null,
    '[]'::jsonb,
    '[]'::jsonb,
    null,
    '/images/illustrations/software-development.svg',
    'Customized Enterprise Websites & Platforms illustration',
    'published',
    true,
    5
  ),
  (
    '06',
    'ai-driven-digital-marketing-growth-suite',
    'AI-Driven Digital Marketing & Growth Suite',
    'Creative',
    null,
    null,
    '[]'::jsonb,
    '[]'::jsonb,
    null,
    '/images/illustrations/creative-digital-growth.svg',
    'AI-Driven Digital Marketing & Growth Suite illustration',
    'published',
    true,
    6
  )
on conflict (slug) do nothing;

-- 3. Services (6 Core Services + 4 Practice Route Pillars)
insert into public.services (
  slug, code, title, short_title, service_kind, category, audience, accent, icon_name,
  headline, short_description, full_description, highlights, capabilities, route_href,
  image_url, image_alt, status, display_order
) values
  (
    'web-development',
    '01',
    'Web Development',
    'Web Development',
    'core',
    'Software & Product',
    'Businesses',
    'electric',
    'Code2',
    'Web Development',
    null,
    null,
    '[]'::jsonb,
    '[]'::jsonb,
    '/services/software-development',
    '/images/illustrations/software-development.svg',
    'Web Development illustration',
    'published',
    1
  ),
  (
    'app-development',
    '02',
    'App Development',
    'App Development',
    'core',
    'Software & Product',
    'Businesses',
    'electric',
    'Smartphone',
    'App Development',
    null,
    null,
    '[]'::jsonb,
    '[]'::jsonb,
    '/services/software-development',
    '/images/illustrations/software-development.svg',
    'App Development illustration',
    'published',
    2
  ),
  (
    'ai-scalable-solutions',
    '03',
    'AI Scalable Solutions',
    'AI Scalable Solutions',
    'core',
    'AI & Automation',
    'Businesses',
    'violet',
    'BrainCircuit',
    'AI Scalable Solutions',
    null,
    null,
    '[]'::jsonb,
    '[]'::jsonb,
    '/services/ai-solutions',
    '/images/illustrations/ai-automation.svg',
    'AI Scalable Solutions illustration',
    'published',
    3
  ),
  (
    'saas-project-development',
    '04',
    'SaaS Project Development',
    'SaaS Project Development',
    'core',
    'Software & Product',
    'Businesses',
    'electric',
    'Monitor',
    'SaaS Project Development',
    null,
    null,
    '[]'::jsonb,
    '[]'::jsonb,
    '/services/software-development',
    '/images/illustrations/software-development.svg',
    'SaaS Project Development illustration',
    'published',
    4
  ),
  (
    'ui-ux-designing',
    '05',
    'UI/UX Designing',
    'UI/UX Designing',
    'core',
    'Creative & Growth',
    'Businesses & Creators',
    'misty',
    'Palette',
    'UI/UX Designing',
    null,
    null,
    '[]'::jsonb,
    '[]'::jsonb,
    '/services/digital-creative',
    '/images/illustrations/creative-digital-growth.svg',
    'UI/UX Designing illustration',
    'published',
    5
  ),
  (
    'ai-agent-automation',
    '06',
    'AI Agent Automation',
    'AI Agent Automation',
    'core',
    'AI & Automation',
    'Businesses',
    'violet',
    'Bot',
    'AI Agent Automation',
    null,
    null,
    '[]'::jsonb,
    '[]'::jsonb,
    '/services/ai-solutions',
    '/images/illustrations/ai-automation.svg',
    'AI Agent Automation illustration',
    'published',
    6
  ),
  (
    'software-development',
    '01',
    'Software & Product Development',
    'Software & Product',
    'practice',
    'Engineering',
    'Businesses',
    'electric',
    'Code2',
    'Resilient web, mobile, desktop, and SaaS systems built for real-world scale.',
    'End-to-end engineering for web platforms, mobile apps, desktop software, and multi-tenant SaaS products.',
    'We architect and build maintainable software products using modern TypeScript, React, cloud-native APIs, and cross-platform frameworks. Every build prioritizes clean architecture, predictable performance, and long-term extensibility.',
    '["Web application development", "Mobile application development", "Desktop application development", "SaaS product development"]'::jsonb,
    '["Next.js & React", "TypeScript", "Cross-Platform Mobile", "Desktop Runtimes", "API & Database Architecture", "Cloud Deployment"]'::jsonb,
    '/services/software-development',
    '/images/illustrations/software-development.svg',
    'Minimalist 2D illustration of software and web application development',
    'published',
    1
  ),
  (
    'ai-solutions',
    '02',
    'AI & Intelligent Automation',
    'AI & Automation',
    'practice',
    'AI Systems',
    'Businesses',
    'violet',
    'BrainCircuit',
    'Practical AI systems, agentic workflows, and automation designed around real operations.',
    'Scalable AI solutions, automated pipelines, and agentic systems that reduce manual effort and sharpen decisions.',
    'Rather than bolting on novelty widgets, we design AI systems with clear guardrails, structured tool access, observability, and human-in-the-loop controls so your workflows stay dependable.',
    '["Scalable AI solutions", "AI-powered automation", "Agentic AI solutions", "Intelligent business workflows"]'::jsonb,
    '["LLM Integration", "Agentic Orchestration", "Retrieval Pipelines", "Workflow Automation", "Structured Evaluation", "API Tooling"]'::jsonb,
    '/services/ai-solutions',
    '/images/illustrations/ai-automation.svg',
    'Minimalist 2D illustration of AI neural nodes and intelligent workflow automation',
    'published',
    2
  ),
  (
    'academic-projects',
    '03',
    'Academic & Project Solutions',
    'Academic & Projects',
    'practice',
    'Education & Research',
    'Students & Colleges',
    'plum',
    'GraduationCap',
    'Structured engineering builds and technical guidance for students and colleges.',
    'College mini projects, final-year major builds, software/AI implementations, and hands-on technical guidance.',
    'We help college students and academic departments move beyond copied boilerplate. Every project is built with clean code, clear architecture diagrams, and guided walkthroughs so students understand how every module works.',
    '["College mini projects", "Final-year major projects", "Technical project development", "Academic project guidance and support"]'::jsonb,
    '["Full-Stack Web", "AI & Machine Learning", "Mobile Applications", "Data & Analytics", "IoT & Software Dashboards", "Code Walkthroughs"]'::jsonb,
    '/services/academic-projects',
    '/images/illustrations/academic-projects.svg',
    'Minimalist 2D illustration of academic engineering study and capstone project solutions',
    'published',
    3
  ),
  (
    'digital-creative',
    '04',
    'Creative & Digital Growth',
    'Creative & Growth',
    'practice',
    'Creative',
    'Businesses & Creators',
    'misty',
    'Palette',
    'Cohesive visual storytelling, video production, design, and digital marketing.',
    'Video editing, graphic design, digital marketing, and social media management that elevate brand clarity.',
    'Great technology deserves clear communication. Our creative and growth studio helps brands present their products with crisp visual identity, engaging video edits, and consistent digital campaigns.',
    '["Video editing", "Digital marketing", "Graphic design", "Social media management"]'::jsonb,
    '["Product Explainers", "Brand Collateral", "Campaign Systems", "Short-Form Video", "Content Calendars", "Visual Direction"]'::jsonb,
    '/services/digital-creative',
    '/images/illustrations/creative-digital-growth.svg',
    'Minimalist 2D illustration of creative design, video editing, and digital growth',
    'published',
    4
  )
on conflict (slug) do nothing;

-- 4. Leadership & Co-Partners
insert into public.team_members (
  name, designation, member_type, statement, profile_image_url, profile_image_alt, status, display_order
)
select v.name, v.designation, v.member_type, v.statement, v.profile_image_url, v.profile_image_alt, v.status, v.display_order
from (values
  ('CHANDRU B', 'Founder of Logic Break Solutions', 'founder', null, null, 'CHANDRU B', 'published', 1),
  ('ASWIN KUMAR', 'Co-Partner', 'co_partner', null, null, 'ASWIN KUMAR', 'published', 2),
  ('MATHIYAZHAGAN', 'Co-Partner', 'co_partner', null, null, 'MATHIYAZHAGAN', 'published', 3),
  ('DARSHAN', 'Co-Partner', 'co_partner', null, null, 'DARSHAN', 'published', 4),
  ('KAMESH', 'Co-Partner', 'co_partner', null, null, 'KAMESH', 'published', 5)
) as v(name, designation, member_type, statement, profile_image_url, profile_image_alt, status, display_order)
where not exists (
  select 1 from public.team_members t where t.name = v.name
);

-- 5. Career Opportunities (3 supplied opportunities)
insert into public.career_opportunities (slug, title, description, employment_type, status, display_order)
values
  ('ai-ml-research-engineer', 'AI / ML Research Engineer', null, null, 'published', 1),
  ('full-stack-cloud-architect', 'Full-Stack Cloud Architect', null, null, 'published', 2),
  ('bci-signal-processing-fellow', 'BCI & Signal Processing Fellow', null, null, 'published', 3)
on conflict (slug) do nothing;

-- 6. Page Content (Home, About, Projects, Services, Contact)
insert into public.page_content (
  page_key, section_key, eyebrow, title, subtitle, body, meta_json, status, display_order
) values
  (
    'home',
    'hero',
    'BREAKING LIMITS. BUILDING INTELLIGENCE.',
    'WE BREAK THE LOGIC. WE BUILD THE FUTURE.',
    null,
    'Transforming ambitious ideas into intelligent digital solutions. From next-generation AI systems to scalable software products, we build technology that moves businesses forward.',
    '{
      "primaryCtaLabel": "Explore Our Services",
      "primaryCtaHref": "/services",
      "secondaryCtaLabel": "Start a Project",
      "secondaryCtaHref": "/contact",
      "stats": [
        { "value": "50+", "label": "Completed Projects" },
        { "value": "4", "label": "Co-Partners" },
        { "value": "2026", "label": "Founded (Aug 22)" },
        { "value": "99.9%", "label": "System Reliability" }
      ]
    }'::jsonb,
    'published',
    1
  ),
  (
    'home',
    'projects_heading',
    'Projects and Case Studies',
    'Work built for intelligent business systems.',
    'intelligent',
    'Six core Logic Break Solutions AI, SaaS, mobile, enterprise web, and digital growth systems.',
    '{}'::jsonb,
    'published',
    2
  ),
  (
    'home',
    'services_heading',
    'Capabilities',
    'What We Do',
    'Do',
    'Select any capability below to inspect how we design, engineer, and deliver solutions across software, AI, academics, and digital growth.',
    '{}'::jsonb,
    'published',
    3
  ),
  (
    'home',
    'about_heading',
    'About Logic Break Solutions',
    'Engineering clarity built for lasting digital systems.',
    'lasting',
    'Logic Break Solutions is a technology and digital solutions company dedicated to turning practical ideas into dependable software, intelligent automation, and cohesive digital brand experiences.',
    '{}'::jsonb,
    'published',
    4
  ),
  (
    'home',
    'cta',
    'Direct Contact',
    'Have an Idea? Let''s Build It.',
    null,
    'No contact forms or automated waiting queues. Connect directly with Logic Break Solutions via WhatsApp, email, or our direct directory.',
    '{}'::jsonb,
    'published',
    5
  ),
  (
    'about',
    'hero',
    'WE ARE LOGIC BREAK SOLUTIONS.',
    'Innovation Begins Where Limitations End.',
    null,
    'Founded on 22 August 2026, Logic Break Solutions was established with a vision to transform innovative ideas into meaningful technological solutions.',
    '{}'::jsonb,
    'published',
    1
  ),
  (
    'about',
    'story',
    'About Us',
    'We don''t just build software. We build possibilities.',
    null,
    'We are a technology-driven company passionate about Artificial Intelligence, software engineering, automation, and digital innovation. Our team focuses on developing scalable applications, intelligent AI systems, modern websites, and SaaS platforms that address real-world challenges.',
    '{
      "secondaryParagraph": "We believe technology should not simply solve problems but create new opportunities. At Logic Break Solutions, we don''t just build software. We build possibilities.",
      "foundedShort": "Est. Aug 22, 2026",
      "globalDeliveries": "50+ Global Deliveries",
      "deepTechTag": "Deep-Tech Core",
      "completedProjectsValue": "50+",
      "completedProjectsSummary": "50+ Projects Successfully Completed",
      "foundedDate": "22 August 2026",
      "operatingLocation": "India // Global Clients"
    }'::jsonb,
    'published',
    2
  ),
  (
    'about',
    'pillars',
    'Company Pillars',
    'Our Mission, Vision, and Approach.',
    'Approach',
    null,
    '{
      "items": [
        { "number": "01", "title": "OUR MISSION", "description": "To develop innovative, intelligent, and scalable digital solutions that create meaningful real-world impact." },
        { "number": "02", "title": "OUR VISION", "description": "To become a technology-driven company recognized for innovation, excellence, and intelligent software development." },
        { "number": "03", "title": "OUR APPROACH", "description": "Combining creativity, advanced technology, and engineering expertise to deliver impactful digital products." }
      ]
    }'::jsonb,
    'published',
    3
  )
on conflict (page_key, section_key) do nothing;
