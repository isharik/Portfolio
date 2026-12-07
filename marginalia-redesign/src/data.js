export const profile = {
  name: 'Sharik Hussain',
  shortName: 'Sharik',
  role: 'AI Operations & Quality Specialist',
  location: 'India',
  email: 'sharikhussain99@gmail.com',
  phone: '+91 60056 22259',
  summary:
    'Hi, I’m Sharik. I’m the kind of person who reads the footnote, stays for the follow-up question, and wants to know whether the thing we built actually helped someone.',
  intro:
    'That curiosity has taken me from customer conversations to AI evaluation, systems work, and telling stories for emerging technology. Different rooms, same instinct: pay attention to the person on the other side of the screen. I like work where the details matter—and where getting them right makes someone’s day a little easier.',
  socials: {
    github: 'https://github.com/isharik',
    linkedin: 'https://linkedin.com/in/sharikhussain1',
    x: 'https://x.com/isharik99',
  },
}

export const credentials = [
  { title: 'Bachelor of Engineering in Computer Science', org: 'MIET · India', period: '2019 — 2023', note: 'GPA 3.1 / 4.0', href: null, logo: '/logos/miet.png' },
  { title: 'Certified System Administrator', org: 'Micro1', period: '2025', note: 'System administration', href: 'https://micro1-portal-data.s3.amazonaws.com/engineer-certificates/1759308472-4893f61f-5c08-4178-8451-d4131afc3683.jpg', logo: '/logos/micro1-mark.svg' },
  { title: 'AWS Academy Graduate', org: 'Amazon Web Services', period: '2022', note: 'AWS Academy Cloud Foundations · 20 course hours', href: 'https://www.credly.com/badges/f77ea8b0-a683-4d04-97f4-34a61a49076f/print', logo: '/logos/aws-wordmark-light.svg' },
  { title: 'Pharos Network Storyteller', org: 'Pharos Network', period: '2025 — Present', note: 'Selected ecosystem contributor', href: 'https://x.com/isharik99', logo: '/logos/pharos-network.png' },
]

export const languages = [
  { name: 'English', level: 'Native', value: 100 },
  { name: 'Hindi', level: 'Native', value: 100 },
  { name: 'Urdu', level: 'Native', value: 100 },
  { name: 'Kashmiri', level: 'Conversational', value: 72 },
]

export const experiences = [
  { company: 'Invisible Technologies', role: 'AI & QA Specialist', period: 'Jul 2026 — Present', type: 'Full-time · Remote', logo: '/logos/invisible.png', copy: 'I evaluate AI-generated work for accuracy, relevance, clarity, and compliance, documenting quality issues across testing tools.' },
  { company: 'Datamark', role: 'Customer Support Specialist', period: 'Mar 2025 — May 2026', type: 'Full-time · Remote', logo: '/logos/datamark.jpg', copy: 'I resolved sensitive, time-critical customer conversations through accurate interpretation, clear explanations, and careful confidentiality.' },
  { company: 'KodeKloud', role: 'System Administrator', period: 'Jan 2024 — Dec 2024', type: 'Full-time · Remote', logo: '/logos/kodekloud.png', copy: 'I supported AWS infrastructure, daily systems operations, incident investigation, and operational reporting.' },
  { company: 'Deloitte', role: 'Technology Consultant Intern', period: 'May 2020 — Sep 2020', type: 'Internship · Remote', logo: '/logos/deloitte.ico', copy: 'I supported cloud-readiness assessments, business analysis, planning, and solution documentation for enterprise engagements.' },
  { company: 'Micro1', role: 'AI & Robotics Trainer', period: 'May 2025 — Present', type: 'Full-time · Remote', logo: '/logos/micro1.png', copy: 'I train and evaluate AI systems through annotation, RLHF, robotics-focused tasks, and Python-supported data workflows.' },
  { company: 'Outlier', role: 'Mathematics & STEM AI Trainer', period: 'Dec 2024 — Present', type: 'Part-time · Remote', logo: '/logos/outlier.svg', copy: 'I evaluate and improve AI-generated mathematics, STEM, computer science, and logical-reasoning solutions.' },
  { company: 'SuperAnnotate', role: 'Python Expert & Mathematics QA Lead', period: 'Aug 2026 — Present', type: 'Part-time · Remote', logo: '/logos/superannotate.svg', copy: 'I lead QA reviews of Python and mathematics responses for correctness, reasoning quality, completeness, and task fit.' },
]

export const skillGroups = [
  { label: 'Customer & Tech Support', short: 'CX', tone: 'mustard', skills: ['Real-time Support', 'Ticket Resolution', 'Technical Troubleshooting', 'Customer Communication', 'Confidentiality Protocols', 'CRM Management'] },
  { label: 'Support Tools & Platforms', short: '{}', tone: 'navy', skills: ['Zendesk', 'Intercom', 'Slack', 'Office 365', 'Google Workspace', 'Hubstaff'] },
  { label: 'Process & Automation', short: 'AP', tone: 'blue', skills: ['Process Documentation', 'Operational SOPs', 'Workflow Optimisation', 'Zapier Workflows', 'Albato Integrations'] },
  { label: 'AI Quality Operations', short: 'AI', tone: 'ink', skills: ['LLM Output Evaluation', 'AI Quality Assurance', 'Structured Feedback', 'Annotation & Labeling', 'RLHF Workflow Support'] },
  { label: 'Technical Foundations', short: '</>', tone: 'coral', skills: ['Python', 'JavaScript', 'HTML & CSS', 'React & Next.js', 'Web Development'] },
  { label: 'Community & Content', short: 'CC', tone: 'paper', skills: ['Ecosystem Storytelling', 'Community Building', 'Educational Content', 'Onboarding Material'] },
]

export const projects = [
  { title: 'Proxima', note: 'agent marketplace', image: '/projects/proxima.png', phoneImage: '/projects/proxima-phone.png', url: 'https://proxima-byecho.vercel.app/', description: 'A transparent marketplace for hiring autonomous agents on BNB Smart Chain.', stack: ['BNB Smart Chain', 'Agent workflows', 'Marketplace UX'], highlights: ['Clear agent discovery', 'Trust-first profiles', 'Fast hand-off from search to action'] },
  { title: 'Pharos Octobot', note: 'AI financial copilot', image: '/projects/octobot-v2.png', phoneImage: '/projects/octobot-mobile.png', url: 'https://pharos-octobot-by-echo.streamlit.app/', description: 'Conversational on-chain context and guidance for the Pharos ecosystem.', stack: ['Python', 'Streamlit', 'On-chain context'], highlights: ['Natural-language guidance', 'Financial context in one view', 'Designed for ecosystem exploration'] },
  { title: 'Onchain Wizard', note: 'developer workspace', image: '/projects/pharos-onchain-wizard.jpg', phoneImage: '/projects/wizard-mobile.png', url: 'https://pros-onchain-wizard.vercel.app/', description: 'Read chain data, monitor contracts, and prepare wallet-authorized actions.', stack: ['React', 'RPC data', 'Wallet flows'], highlights: ['Contract and network visibility', 'Readable transaction context', 'Safer prepared actions'] },
  { title: 'Pulse OS', note: 'AI operating system', image: '/projects/pulseos.png', phoneImage: '/projects/pulseos-wallpaper.png', phoneHeading: 'Pulse OS', url: 'https://pulse-os-one.vercel.app/', description: 'A unified AI-powered workspace for business operations.', stack: ['React', 'AI workflows', 'Operations design'], highlights: ['Unified work surface', 'Structured daily workflows', 'Actionable business context'] },
  { title: 'Prosper Atlas', note: '3D ecosystem map', image: '/projects/prosper.png', phoneImage: '/projects/prosper-atlas-phone.png', url: 'https://prosper-atlas-echoplex.vercel.app/', description: 'An interactive map of the Prosper ecosystem on Pharos.', stack: ['React', '3D visualisation', 'Ecosystem data'], highlights: ['Spatial ecosystem discovery', 'Connected protocol stories', 'A navigable visual index'] },
  { title: 'Bagley', note: 'contribution workspace', image: '/projects/bagley-detail.png', phoneImage: '/projects/bagley-wallpaper.svg', url: 'https://bagley-ebon.vercel.app/#/work', description: 'A contribution workspace on Gno Onyx testnet, connecting shared funding, exact-revision review, and portable settlement evidence.', stack: ['React & TypeScript', 'Gno realms', 'GitHub workflows'], highlights: ['Shared milestone funding and signed applications', 'Revision-bound review and separate arbitration councils', 'Wallet-free verification with a Settlement Passport'] },
]

export const facts = [
  { icon: '⌁', title: 'Clarity is my default', text: 'I translate technical complexity into language people can act on.' },
  { icon: '⌨', title: 'I enjoy the edge cases', text: 'The strange failure is usually where the useful learning begins.' },
  { icon: '↗', title: 'Remote by design', text: 'I have shipped across teams, tools, time zones, and asynchronous workflows.' },
  { icon: '☕', title: 'Documentation first', text: 'Good notes turn one solved problem into a repeatable process.' },
  { icon: '◉', title: 'Human in the loop', text: 'I care about the judgment behind quality AI systems.' },
  { icon: '♫', title: 'Always learning', text: 'New tools are interesting; learning when to use them is the real craft.' },
]
