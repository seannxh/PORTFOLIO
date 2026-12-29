// Every word on the site lives here, so updating it never means touching a component.

export const links = {
  email: 'nohsean6@gmail.com',
  github: 'https://github.com/seannxh',
  linkedin: 'https://www.linkedin.com/in/seannxh/',
  resume: '/snohwres.pdf',
}

export const intro = {
  name: 'Sean Noh',
  lead: 'Full-stack software engineer. I build web apps with React and TypeScript on the front and Spring Boot on the back.',
  now: "Most recently I was a Software Engineer Apprentice on Affirm's checkout team.",
  facts: ['Houston, TX', 'U.S. citizen', 'Open to relocate', 'Looking for full-time work'],
}

export const affirm = {
  role: 'Software Engineer Apprentice',
  team: 'Affirm, Main Checkout',
  dates: 'June to December 2026, remote',
  work: [
    {
      title: 'Led a fix for checkout errors',
      text: 'Some checkouts failed with HTTP 400 errors when they were created. I traced them through the logs to badly formatted data, wrote the tech spec, changed the retry logic and added integration tests.',
    },
    {
      title: 'Tested a new product end to end',
      text: 'Built the Playwright test suite for a newly shipped product, covering five critical user flows before release.',
    },
    {
      title: 'Redesigned the developer docs navigation',
      text: 'Led it from design through release with product managers and stakeholders, then became the person the team asks when the docs site breaks.',
    },
    {
      title: 'Got checkout ready for Black Friday',
      text: 'Fixed flaky tests so CI stayed reliable, and rebuilt the dashboards and logs we used to watch product health.',
    },
    {
      title: 'Cleaned up the frontend',
      text: 'Helped move the codebase from JavaScript to TypeScript and rolled out shared ESLint and Prettier rules.',
    },
  ],
}

export const education = {
  school: 'General Assembly',
  program: 'Software Engineering Immersive, 2025',
  text: 'A full-time program, 500+ hours, covering full-stack development and working in Agile teams.',
}

export type ProjectId = 'ledgerly' | 'crypto' | 'review' | 'dispatcher'

export interface Project {
  id: ProjectId
  name: string
  what: string
  choice: string
  why: string
  stack: string
  links: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    id: 'ledgerly',
    name: 'Ledgerly',
    what: 'An expense tracker that shows what is left to spend this month and where the money went. Add spending with a receipt photo, a bank CSV, a form or a sentence in the chat.',
    choice: 'The chat drafts, you confirm.',
    why: "The AI can't write to the database, and SQL adds up the totals instead of the model. It costs one extra tap, but a wrong guess never lands in your records.",
    stack: 'React, TypeScript, Java, Spring Boot, MySQL, OpenAI',
    links: [
      { label: 'Open the app', href: 'https://ledgerly-tracker-seven.vercel.app' },
      { label: 'Frontend code', href: 'https://github.com/seannxh/ExpenseTrackerFE' },
      { label: 'Backend code', href: 'https://github.com/seannxh/ExpenseTrackerBE' },
    ],
  },
  {
    id: 'crypto',
    name: 'Crypto Alerts',
    what: 'Pick a coin and a price, and it sends you a Telegram message when the price crosses it.',
    choice: 'A retry can never create a second alert.',
    why: 'Each request can carry an idempotency key, saved in the same database transaction as the alert. If the app crashes halfway, you get both or neither.',
    stack: 'Kotlin, Spring Boot, PostgreSQL, Redis, React, TypeScript, Docker',
    links: [
      { label: 'Backend code', href: 'https://github.com/seannxh/crypto-alerts' },
      { label: 'Frontend code', href: 'https://github.com/seannxh/crypto-alerts-web' },
    ],
  },
  {
    id: 'review',
    name: 'ReviewAI',
    what: 'A GitHub App that reads each pull request with Claude and comments on the exact lines that look wrong.',
    choice: 'The code it reads is never trusted.',
    why: 'Every GitHub webhook has to be signed, the diff is treated as untrusted input to the model, and you only see reviews for repos GitHub says you can read.',
    stack: 'Java, Spring Boot, PostgreSQL, React, TypeScript, Claude',
    links: [
      { label: 'Try the demo, no sign-in', href: 'https://aicodereviewfe.vercel.app/demo' },
      { label: 'Backend code', href: 'https://github.com/seannxh/aicodereviewpullbackend' },
      { label: 'Frontend code', href: 'https://github.com/seannxh/aicodereviewfe' },
    ],
  },
  {
    id: 'dispatcher',
    name: 'Home repair dispatcher',
    what: 'You describe the problem, and one AI agent works out the trade, gives a price range and holds a visit with a plumber. In progress, with made-up plumbers for now.',
    choice: 'I wrote the tests before the agent.',
    why: "Each practice case has a known right answer. On my latest run with Claude Haiku it got 70 of 79 right, including all 9 emergencies. I'm working through the misses now.",
    stack: 'Python, FastAPI, Claude tool use, evals',
    links: [{ label: 'Code', href: 'https://github.com/seannxh/home-repair-dispatcher' }],
  },
]

export const alsoBuilding = {
  name: 'Sweepbook',
  text: 'Bookkeeping for small cleaning companies: pay periods, supply orders and invoices in one place instead of a spreadsheet. Kotlin, Spring Boot and React. The code is private for now.',
}

export const earlier = [
  {
    name: 'Financial Stone',
    text: 'A practice banking app with accounts, transfers and transaction history. React, Django and PostgreSQL.',
    live: 'https://bankapp-4gry.onrender.com/',
    code: 'https://github.com/seannxh/BANKAPP',
  },
  {
    name: "Don's Asian Cuisine",
    text: 'A restaurant site with a menu the staff can edit, built with two other developers. React, Node.js and MongoDB.',
    live: 'https://ferestraunt-gvvc.onrender.com/home',
    code: 'https://github.com/seannxh/DACFEWEBSITE',
  },
  {
    name: 'Wordle',
    text: 'My version of the word game in plain HTML, CSS and JavaScript.',
    live: 'https://wordle-3sov.onrender.com',
    code: 'https://github.com/seannxh/WORDLE',
  },
]

export const skills = [
  { group: 'Languages', items: 'TypeScript, JavaScript, Kotlin, Java, Python, SQL' },
  { group: 'Frontend', items: 'React, Tailwind CSS, Recharts, HTML, CSS' },
  { group: 'Backend', items: 'Spring Boot, Django, Flask, Node.js, Express' },
  { group: 'Data', items: 'PostgreSQL, MySQL, MongoDB, Redis, Snowflake' },
  { group: 'Testing', items: 'Playwright, JUnit, Jest, Selenium' },
  { group: 'Shipping', items: 'Docker, AWS, GitHub Actions, Chronosphere' },
]

export const about = {
  title: 'Say hello',
  text: "Computers hooked me when I was 8, and I still like turning an idea into something that runs. I love learning and solving tough bugs. If you're hiring, I'd like to hear about it.",
}
