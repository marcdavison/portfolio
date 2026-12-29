// ─────────────────────────────────────────────────────────────
//  ALL THE CONTENT ON THE SITE LIVES HERE.
//  Edit this file on github.com (pencil icon → Commit changes to main)
//  and the site rebuilds and redeploys automatically.
//
//  Images / PDFs: upload them to the /public folder, then refer to them by
//  file name, e.g. image: 'projects/predictor.png' for public/projects/predictor.png
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Marc Davison',
  role: 'Software engineer',
  // The word in `highlight` gets the teal underline.
  tagline: 'with a passion for building mobile and web apps people love to use.',
  highlight: 'passion',
  // Leave any of these as '' to hide the icon.
  linkedin: 'https://www.linkedin.com/in/your-profile',
  github: 'https://github.com/marcdavison',
  email: 'marcdavison77@hotmail.com',
}

// Each block is a sub-heading followed by a paragraph.
export const about = [
  {
    heading: 'IN THE BEGINNING',
    text: 'I landed in the world of programming and software by chance. Whilst enjoying a degree in Media Tech & Production it became clear that the industries of TV, Radio and Print were not the easiest to break into. So I pivoted, I turned my 3 year university stint into a 4 year sandwich degree and landed my first role building eLearning software using an icon-based programming tool called Macromedia Authorware. During this placement the penny dropped and I excelled.\n\nThe process of receiving a problem and architecting my way to answer was something that I took to like a duck to water and I genuinely love this challenge in our work. After these early steps I continued to grow, working closely with clients such as RBS, BMW and Lloyds Pharmacy. As the technology advanced so did my skillset and it’s this “keeping up with the tech” belief or mantra that has held me in good stead in this industry.',
  },
  {
    heading: 'Outside of work',
    text: "I build side projects to learn new things. The one I'm most proud of is a football prediction app that a group of friends and I play every week, complete with live leaderboards and push notification reminders.",
  },
]

export const experience = [
  {
    start: 'Dec 2021',
    end: 'Dec 2026',
    role: 'Senior Software engineer',
    company: 'Leighton / British Airways',
    url: '', // company website (optional)
    // One paragraph per entry.
    points: [
      'Technical lead for the British Airways Help platform, helping evolve the product from MVP into a mature enterprise Angular application serving a global customer base. Working as part of an Agile team I am the key technical driver across the full development lifecycle. From ideation, through development and then to support I play a key role in developing a product to help our customers self-serve before, during and after their journey with BA.',
    ],
    // Optional: highlights that expand when clicked. Remove, or leave as [], to hide.
    // Use \n\n in a description to start a new paragraph.
    highlights: [
      { title: 'Mock highlight one', description: 'Mock description. Replace this with real content.' },
      { title: 'Mock highlight two', description: 'Mock description. Replace this with real content.\n\nThis is a second paragraph, made with a blank line.' },
      { title: 'Mock highlight three', description: 'Mock description. Replace this with real content.' },
    ],
    tech: ['Angular', 'TypeScript', 'AEM', 'Adobe Target', 'GraphQL', 'Salesforce / Agentforce', 'Node.js'],
  },
  {
    start: 'June 2013',
    end: 'Dec 2021',
    role: 'Senior developer',
    company: 'SaleCycle',
    url: 'https://www.salecycle.com/',
    points: ['Worked within onboarding and support teams helping major e-commerce clients maximise conversion through behavioural analytics, customer journey tracking and onsite personalisation. Using TypeScript, SQL and web analytics tools, I analysed customer interactions, identified behavioural patterns and implemented technical enhancements to improve data quality and business outcomes.',
    'Collaborated closely with designers, consultants and clients to create personalised customer experiences, troubleshoot production issues and continuously refine platform performance. Played an active role in mentoring new team members and sharing technical knowledge across the wider organisation.'
    ],
    highlights: [
      { title: 'Mock highlight one', description: 'Mock description. Replace this with real content.' },
      { title: 'Mock highlight two', description: 'Mock description. Replace this with real content.\n\nThis is a second paragraph, made with a blank line.' },
      { title: 'Mock highlight three', description: 'Mock description. Replace this with real content.' },
    ],
    tech: ['JavaScript', 'TypeScript', 'SQL', 'AWS Cloudwatch', 'Handlebars', 'Cucumber', 'Angular', 'NodeJS'],
  },
]

// Optional: upload your CV to /public (e.g. cv.pdf) and set cv: 'cv.pdf'. Leave '' to hide the link.
export const cv = ''

export const projects = [
  {
    title: 'PredictTheScore: React Native + Firebase',
    url: 'https://www.predictthescore.co.uk', // live link, app store link or repo (optional)
    image: '', // e.g. 'projects/predictor.png' (optional)
    description:
      'A mobile prediction game for friends: predict the score of every fixture, climb a live leaderboard, and get push notification reminders before kick-off. Scheduled Cloud Functions check who is missing predictions and send personalised Expo push notifications.',
    tech: ['React Native', 'Expo', 'Firebase', 'Cloud Functions', 'Firestore', 'Agent LLM', 'Posthog'],
  },
  {
    title: 'Developer Portfolio',
    url: 'https://github.com/marcdavison/portfolio',
    image: '',
    description:
      'This site: a React single-page app built with Vite, with all content in one data file, deployed to GitHub Pages by a GitHub Actions workflow on every push.',
    tech: ['React', 'Vite', 'GitHub Actions'],
  },
]

export const courses = [
  {
    title: 'Claude Platform',
    provider: 'Anthropic',
    date: 'WIP December 2026',
    url: '',
  },
  {
    title: 'Claude Code 101',
    provider: 'Anthropic',
    date: 'November 2026',
    url: '',
  },
  {
    title: 'Claude 101',
    provider: 'Anthropic',
    date: 'November 2026',
    url: '',
  },
  {
    title: 'React Native - The Practice Guide',
    provider: 'Maximilian Schwarzmuller - Udemy',
    date: 'October 2025',
    url: '',
  },
  {
    title: 'React  - The Complete Guide (inc. NextJS, Redux)',
    provider: 'Maximilian Schwarzmuller - Udemy',
    date: 'September 2024',
    url: '',
  },
  {
    title: 'AWS Technical Essentials',
    provider: ' AWS Partner Network',
    date: '2023',
    url: '',
  },
  {
    title: 'AWS Partner Accreditation (Technical)',
    provider: 'AWS Partner Network',
    date: '2023',
    url: '',
  },
  {
    title: 'NodeJS The Complete Guide (MVC, REST APIs, GraphQL, Deno)',
    provider: 'Maximilian Schwarzmuller - Udemy',
    date: '2017',
    url: '',
  },
  {
    title: 'The Complete Angular Course: Beginner to Advanced',
    provider: 'Maximilian Schwarzmuller - Udemy',
    date: '2017',
    url: '',
  },
]

// Skills, grouped. Shown as a simple list under each heading.
export const technology = [
  {
    group: 'Languages',
    items: [ 'JavaScript', 'TypeScript', 'PHP', 'SQL'],
  },
  {
    group: 'Dev Tools & Software',
    items: [ 'VS Code', 'Github', 'Gitlab', 'Postman', 'Teamsite', 'Adobe Experience Manager', 'Salesforce', 'SQL Server Management Studio', 'Joomla', 'Wordpress'],
  },
  {
    group: 'AI Assisted Development',
    items: [ 'Claude'],
  },
  {
    group: 'Frontend & Mobile',
    items: [ 'Angular', 'React', 'React Native (Expo)', 'NextJs'],
  },
  {
    group: "Backend & Api's",
    items: ['NodeJS', 'Express', 'ASP', 'JSP', 'GraphQL'],
  },
  {
    group: "Databases & Backend Services",
    items: ['SQL', 'Firebase', 'Firestore', 'MongoDB'],
  },
  {
    group: 'Cloud, DevOps & Architecture',
    items: ['GCP', 'AWS', 'Ci/CD', 'Serverless'],
  },
  {
    group: 'Testing and Automation',
    items: ['Playwright', 'Cypress', 'Cucumber'],
  },
  {
    group: 'Observability & Analytics',
    items: ['Splunk', 'DataDog', 'PostHog', 'Google Analytics', 'Adobe Analytics'],
  },
  {
    group: 'Build tools and package management',
    items: ['npm', 'Webpack'],
  },
  {
    group: 'Templating engines',
    items: ['EJS', 'Handlebars', 'PUG'],
  },
]
