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
    heading: 'What I do',
    text: 'I build full-stack apps with React, React Native and Firebase, from the first idea through to the app store. I care about clean code, fast feedback and products that feel good to use.',
  },
  {
    heading: 'Outside of work',
    text: "I build side projects to learn new things. The one I'm most proud of is a football prediction app that a group of friends and I play every week, complete with live leaderboards and push notification reminders.",
  },
]

export const experience = [
  {
    start: ' 2022',
    end: 'Present',
    role: 'Software engineer',
    company: 'Company Name',
    url: '', // company website (optional)
    // One paragraph per entry.
    points: [
      'A one-line summary of the role and the team you work in.',
      'A highlight: something you built or led, and the impact it had.',
      'Another highlight: a technical challenge you solved.',
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'Firebase'],
  },
  {
    start: 'June 2023',
    end: 'Dec 2021',
    role: 'Senior developer',
    company: 'SaleCycle',
    url: 'https://www.salecycle.com/',
    points: [`Worked within onboarding and support teams helping major e-commerce clients maximise conversion through behavioural analytics, customer journey tracking and onsite personalisation. Using TypeScript, SQL and web analytics tools, I analysed customer interactions, 
    identified behavioural patterns and implemented technical enhancements to improve data quality and business outcomes.\n\n Collaborated closely with designers, consultants and clients to create personalised customer experiences, troubleshoot production issues and continuously refine platform performance. 
    Played an active role in mentoring new team members and sharing technical knowledge across the wider organisation.`],
    tech: ['JavaScript', 'TypeScript', 'SQL', 'AWS Cloudwatch', 'Handlebars', 'Cucumber', 'Angular', 'NodeJS'],
  },
]

// Optional: upload your CV to /public (e.g. cv.pdf) and set cv: 'cv.pdf'. Leave '' to hide the link.
export const cv = ''

export const projects = [
  {
    title: 'Football Predictor: React Native + Firebase',
    url: '', // live link, app store link or repo (optional)
    image: '', // e.g. 'projects/predictor.png' (optional)
    description:
      'A mobile prediction game for friends: predict the score of every fixture, climb a live leaderboard, and get push notification reminders before kick-off. Scheduled Cloud Functions check who is missing predictions and send personalised Expo push notifications.',
    tech: ['React Native', 'Expo', 'Firebase', 'Cloud Functions', 'Firestore'],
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
    items: ['Splunk', 'DataDog', 'PostHog', 'Google Analyitcs', 'Adobe Analytics'],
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
