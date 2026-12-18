// Single source of truth for all site content. Copy lifted from the prototype.
// Media lives in /public/media (optimized webp + base64 blur placeholders).
import type { Shot } from './galleryData'

export const profile = {
  first: 'CONNOR',
  last: 'CLOSE',
  leftLabel: 'Founder / Builder',
  rightLabel: 'Engineering · Product · AI',
  location: 'Philadelphia, PA',
  photo: '/media/profile.webp',
  // tiny base64 placeholder -> resolves into the full asset, no white flash
  photoBlur:
    'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAUAA8DASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDIE8mMhSfpUiSvJMiNwOePwq5pUDQtI5gZBgAEgjmq8scovpJFtmPzHaB1I6ZrIvodeyhuCM5qOeFDDjaOOntRRWxmf//Z',
}

export type NavItem = { label: string; href: string; chevron?: boolean }
export const nav: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#jel', chevron: true },   // work opens on the featured build
  { label: 'Résumé', href: '#resume' },
  { label: 'Contact', href: '#contact' },
]

export const contact = {
  email: 'cclosework@gmail.com',
  linkedin: 'https://www.linkedin.com/in/c0nn0r-cl0se',
  github: 'https://github.com/K3lloggs',
  location: 'Fishtown, Philadelphia PA',
  year: 2026,
}

export const statement = {
  kicker: 'The work',
  // <em> wraps the italic clay accent
  lead: 'Software and AI that ',
  accent: 'pays for itself',
  tail: '.',
}

export type Stat = {
  value: number
  prefix?: string
  suffix?: string
  decimals?: number
  display?: string // overrides count-up (e.g. "5/5")
  label: string
}
export const stats: Stat[] = [
  { prefix: '~$', value: 90, suffix: 'K', label: 'Saved per year with automation and agents' },
  { value: 99, suffix: '%', label: 'Of manual store admin handed to a browser agent' },
  { value: 5, display: '5/5', label: 'App Store rating at launch' },
]

export const marquee = ['Data Engineering', 'Mobile Development', 'Cloud Dev', 'Product Design', 'UI/UX', 'Web Design', 'Agent development']

export type Service = { num: string; title: string; body: string; tags: string[] }
export const services: Service[] = [
  {
    num: '01',
    title: 'Product Design &\nGo-to-Market',
    body: 'Concept to launch. Product Scope. I define the flows, and take it to market — Demonstrated Track Record of Go To Market.',
    tags: ['MVP → Launch', 'Product Strategy', 'Roadmapping', 'B2B / B2C', 'Positioning'],
  },
  {
    num: '02',
    title: 'UI / UX',
    body: 'Interfaces that prompt users. Cognitively intuitive design. User journeys, wireframes, and prototypes grounded scientific design principles.',
    tags: ['User Flows', 'Wireframing', 'Prototyping', 'Figma', 'Design Systems'],
  },
  {
    num: '03',
    title: 'Web Design &\nDevelopment',
    body: 'Fast, responsive, modern sites — designed and built. Clean front ends on real backends and cloud infrastructure, the kind that stay live and measured instead of breaking the week after handoff.',
    tags: ['React', 'TypeScript', 'Next.js', 'Responsive', 'SEO-Ready', 'Vercel / GCP'],
  },
  {
    num: '04',
    title: 'Mobile\nDevelopment',
    body: 'Native-feel apps, end to end. — Stripe checkout, real-time inventory. Hit me.',
    tags: ['React Native', 'Expo', 'iOS', 'Firebase', 'Stripe', 'Push Notifications'],
  },
  {
    num: '05',
    title: 'Software\nEngineering',
    body: 'Full-stack builds and the plumbing behind them. ETL, API dev, cloud infra, ai.',
    tags: ['Python', 'Go', 'JavaScript', 'SQL / NoSQL', 'Docker', 'Kubernetes', 'GCP · AWS · Azure'],
  },
  {
    num: '06',
    title: 'AI Automation &\nAgents',
    body: 'Autonomous agents and AI workflows that do the work nobody should be doing by hand',
    tags: ['Playwright Agents', 'n8n Workflows', 'MCP', 'Claude Code', 'Web Crawlers', 'Automated QC'],
  },
]

export const about = {
  kicker: 'About',
  bigLead: 'One person, the ',
  bigAccent: 'whole',
  bigTail: ' pipeline — design, code, ship, automate.',
  body: [] as string[],
}

export const jel = {
  kicker: 'Featured build',
  lead: 'Jake Effective ',
  accent: 'Land',
  tagline: 'Distressed Philadelphia land, scored for a fast flip.',
  body: 'A live map of every distressed lot in the city. It scores each one, prices the bid, and ranks the builders most likely to buy it next.',
  meta: 'Technical cofounder · Design & build · 2026',
  duration: 39.2,
  // start time (s) of each chapter in the demo clip; the rail follows playback
  chapters: [
    { at: 0, label: 'Map', title: 'Every distressed lot in one live map' },
    { at: 4.25, label: 'Filters', title: 'Slice by zip, score tier and zoning' },
    { at: 11.25, label: 'Insights', title: 'Pipeline totals update as you filter' },
    { at: 13.81, label: 'Buyers', title: 'Builders ranked by who buys next' },
    { at: 18.69, label: 'Bid ladder', title: 'Open, target and ceiling from real sales' },
    { at: 22.69, label: 'Records', title: 'Deeds, transfers and violations in one place' },
    { at: 26.19, label: 'Buyer fit', title: 'Why each builder fits the lot' },
    { at: 30.19, label: 'Buy box', title: 'Your numbers drive every score' },
    { at: 33.49, label: 'Email', title: 'Batch outreach, best score first' },
    { at: 35.99, label: 'Call desk', title: 'Dial with the script and bid in front of you' },
  ],
  tags: ['Python', 'Data Pipelines', 'Scoring Model', 'Geospatial', 'Vercel'],
  video: '/media/jel/jel-demo.mp4',
  poster: '/media/jel/jel-poster.webp',
}

export const salon = {
  kicker: 'Mobile app',
  lead: 'Watch ',
  accent: 'Salon',
  tagline: 'A luxury watch counter in your pocket.',
  body: 'The iOS app for Shreve, Crump & Low. Live inventory, trade-ins and messaging, synced to the store in real time.',
  meta: 'Technical cofounder · Product lead · 2024 — 25',
  tags: ['React Native', 'Expo', 'Firebase', 'Stripe', 'iOS'],
  // re-encoded from clip0.mp4 to stream on phones: index first, no audio, 30fps, 720 wide
  video: '/media/salon/salon-phone.mp4',
  poster: '/media/salon/salon-phone-poster.webp',
  duration: 28.7,
  // start time (s) of each chapter in the clip; the list follows playback
  chapters: [
    { at: 0, label: 'Feed', title: 'New arrivals, live from the store' },
    { at: 9.8, label: 'Detail', title: 'Specs, price and stock on every piece' },
    { at: 13, label: 'Gallery', title: 'Full-screen photos, swipe through' },
    { at: 21.8, label: 'Trade', title: 'Trade-in requests from the app' },
    { at: 24.6, label: 'Message', title: 'Message the store about any watch' },
  ],
  brand: {
    name: 'Shreve, Crump & Low',
    seal: '/media/scl-seal.webp',
    since: 'Boston · Est. 1796',
    line: "Built for one of America's oldest jewelers.",
    facts: [
      { n: '1796', l: 'Founded in Boston' },
      { n: '230', l: 'Years serving New England' },
      { n: 'Davis Cup', l: 'Trophy maker' },
    ],
  },
  stats: [
    { n: '80', l: 'Active users in 10 days' },
    { n: '5/5', l: 'App Store rating' },
    { n: '0', l: 'Security incidents' },
  ],
}

export type Project = {
  title: string
  sub: string
  src: string
  blur: string
  /** 'cover' fills the 4:3 card; 'contain' frames a tall asset (e.g. a phone) on its own. */
  fit: 'cover' | 'contain'
  /** optional in-view / hover video (poster = src). Drop a clip in to light it up. */
  video?: { mp4?: string; webm?: string }
  href?: string
  /** small meta line shown in the case-study modal (stack / context / dates) */
  meta?: string
  /** longer case-study copy shown in the modal */
  summary?: string
  /** phone-screen gallery — its presence makes the card open the case-study modal */
  gallery?: Shot[]
}
export const projects: Project[] = [
  {
    title: 'B2B Wholesale Network',
    sub: '$4.6M Inventory · GTM',
    src: '/media/work-wholesale.webp',
    blur: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAALABQDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDqZriRGIWB3A7g9akUFhnGMjoc1LtHpUbsVbA4FACOuDzRTlO4ZPNFAH//2Q==',
    fit: 'cover',
  },
  {
    title: 'Browser Automation Agent',
    sub: 'Playwright · AI',
    src: '/media/work-agent.webp',
    blur: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAANABQDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDC+b1wMU0nIzuOKeFLLnOMimY4xx+VACA/7RooCe9FAH//2Q==',
    fit: 'cover',
    // Drop a compressed clip here (poster falls back to src) to enable in-view/hover play:
    // video: { mp4: '/media/work-agent.mp4', webm: '/media/work-agent.webm' },
  },
  {
    title: 'ETL & Data Pipeline',
    sub: 'Python · GCP',
    src: '/media/work-etl.webp',
    blur: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAMABQDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDmwckdKUdOaYp5pyHtQAhx2opzSc4CqMcdOtFAH//2Q==',
    fit: 'cover',
  },
  {
    title: 'PAC Sitting',
    sub: 'Pet Care Platform · Design & Build',
    src: '/media/work-pac.webp',
    blur: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAKABQDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDrXcRjIUk+g60xZ/n2sj9eGxx/OpCARyKaoGegpANMEIJIiTLHJO3qfWipDRQB/9k=',
    fit: 'cover',
  },
]

export type Job = {
  role: string
  org: string
  place: string
  dates: string
  bullets: string[]
}
export type SkillGroup = { label: string; items: string[] }
export type Credential = { name: string; place: string; dates: string }

export const resume = {
  kicker: 'Résumé',
  // a plain-text copy lives in /public for download
  download: '/resume.txt',
  experience: [
    {
      role: 'Technical Cofounder · Design & Build',
      org: 'Jake Effective Land',
      place: 'Philadelphia, PA',
      dates: '2026 — Present',
      bullets: [
        'Built an ETL pipeline on Philadelphia open data (Carto SQL, ArcGIS REST) that narrows a 230 MB city export to 1,517 target lots across 12 zip codes and joins 7 city datasets, refreshed daily.',
        'Rebuilt lot scoring from 1,653 deeds, 3,507 builder land purchases and 718 land sales; backtested the builder-demand signal at AUC 0.70 and found land prices track location and lot size, not unit count.',
        'Raised skip-trace match rate from 10% to 80% with multi-pass lookups and owner-name matching, reaching 923 of 1,142 private owners.',
        'Merged LLC records into 694 builder profiles with union-find entity resolution, tripling builders with a phone number (104 to 317).',
        'Shipped a map-based web app (Leaflet) with a call desk, outreach queue and buyer ranking, tested with Playwright against the full dataset; migrating state to PostgreSQL/PostGIS and scheduled serverless functions.',
      ],
    },
    {
      role: 'Technical Cofounder · Product Lead',
      org: 'Shreve, Crump & Low',
      place: 'Boston, MA',
      dates: 'Nov 2024 — Jun 2025',
      bullets: [
        'Led the mobile commerce app end-to-end as the sole engineer and project lead, reporting directly to executives on scope, timeline, and ROI — grew to 80 active users within 10 days of launch, a 5/5 App Store rating, and zero security incidents.',
        'Created and launched a B2B wholesale network across vendors to circulate stagnant inventory — bringing $4.6M of dead stock online, directly available to 1,000+ added stores. First in the industry. Collected 4,000 distinct vendor contacts via a web-crawler agent.',
        'Built an ETL pipeline creating a true data source and syncing legacy systems, eliminating manual catalog work and saving ~30 hrs/week (~$35K/year); extended it for automated ingestion driving business and product insight and QC — cutting SKU onboarding from a multi-day effort to a ~30-minute cloud function.',
        'Built an autonomous browser agent (Playwright) to execute web-admin CRUD and recurring tasks, eliminating ~99% of manual effort managing product on the store website (~$45K/year saved).',
        'Cleared a 10-year, 32,000-product SKU data-integrity backlog with Python — hitting 100% accuracy and avoiding a $25K vendor contract. Originally kept on paper.',
      ],
    },
    {
      role: 'Machine Learning Research · Computer Vision',
      org: 'University of Massachusetts, Boston',
      place: 'Boston, MA',
      dates: '2022 — 2023',
      bullets: [
        'Built a TensorFlow CNN that detects grade 4 glioma (glioblastoma), the most aggressive primary brain tumor, in brain MRI scans, reaching 92.07% validation accuracy.',
        'Augmented a 3,000-image glioma MRI set in Google Colab, raising detection accuracy from 51% to 92%.',
      ],
    },
  ] as Job[],
  skills: [
    { label: 'Stack', items: ['Python', 'Go', 'JavaScript', 'C / C++', 'SQL / NoSQL', 'React', 'Docker', 'Kubernetes', 'Linux', 'Git'] },
    { label: 'Cloud', items: ['GCP', 'AWS', 'Azure'] },
    { label: 'ML / AI', items: ['TensorFlow', 'PySpark', 'n8n', 'Playwright', 'MCP', 'Claude Code'] },
    { label: 'Languages', items: ['English (native)', 'Spanish (conversational)', 'Italian (basic)', 'Arabic (basic)'] },
  ] as SkillGroup[],
  education: [
    { name: 'University of Massachusetts, Boston', place: 'B.S. Computer Science', dates: '2022 — 2024' },
    { name: 'University of Maine', place: 'Computer Science · Cybersecurity Team', dates: '2020 — 2022' },
  ] as Credential[],
  credentials: [
    { name: 'Google Advanced Data Analytics', place: 'Certificate', dates: '2024' },
    { name: 'IBM Data Science Professional', place: 'Certificate', dates: '2022' },
    { name: 'Cisco Certified Network Associate', place: 'CCNA', dates: '2020' },
  ] as Credential[],
}
