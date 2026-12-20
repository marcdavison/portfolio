// ─────────────────────────────────────────────────────────────
//  ALL THE TEXT ON THE SITE LIVES HERE.
//  Edit this file (on github.com: open it, click the pencil, commit)
//  and the site rebuilds and redeploys automatically.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Your Name',
  role: 'Full-Stack Developer',
  tagline:
    'I build mobile and web apps with React, React Native and Firebase, from the first idea to the app store.',
  location: 'United Kingdom',
  // Optional: put a photo in the /public folder and set e.g. 'me.jpg'. Leave '' to show initials.
  photo: '',
  // Optional: put your CV in /public (e.g. 'cv.pdf'). Leave '' to hide the button.
  cv: '',
}

export const about = [
  "I'm a developer who enjoys turning ideas into products people actually use. Most of my recent work is in the React ecosystem, with Firebase on the back end.",
  'Outside of work I build side projects, like a football prediction app my friends and I play every week.',
]

export const skills = [
  { group: 'Frontend', items: ['React', 'React Native', 'Expo', 'TypeScript', 'JavaScript', 'HTML & CSS'] },
  { group: 'Backend', items: ['Firebase', 'Cloud Functions', 'Firestore', 'Realtime Database', 'Node.js'] },
  { group: 'Tools', items: ['Git & GitHub', 'GitHub Actions', 'Google Cloud', 'Push Notifications'] },
]

export const projects = [
  {
    title: 'Football Predictor App',
    description:
      'A mobile prediction game for friends: predict scores for each fixture, climb the leaderboard, and get push reminders before kick-off.',
    tech: ['React Native', 'Expo', 'Firebase', 'Cloud Functions'],
    // Leave a link as '' to hide its button.
    live: '',
    code: '',
  },
  {
    title: 'Developer Portfolio',
    description: 'This site: a React single-page app built with Vite and deployed to GitHub Pages by GitHub Actions.',
    tech: ['React', 'Vite', 'GitHub Actions'],
    live: '',
    code: '',
  },
  {
    title: 'Project Three',
    description: 'A short description of what it does, who it is for and what you are proud of.',
    tech: ['React', 'TypeScript'],
    live: '',
    code: '',
  },
]

export const experience = [
  {
    role: 'Software Developer',
    company: 'Company Name',
    period: '2022 – Present',
    summary: 'One or two lines about what you built and the impact it had.',
  },
  {
    role: 'Junior Developer',
    company: 'Previous Company',
    period: '2020 – 2022',
    summary: 'One or two lines about what you worked on.',
  },
]

export const contact = {
  email: 'you@example.com',
  github: 'https://github.com/your-username',
  linkedin: 'https://www.linkedin.com/in/your-profile',
}
