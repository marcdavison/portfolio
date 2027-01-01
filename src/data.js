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
    url: '',
    points: [
      'Technical Lead in the Help CI team at British Airways, our team managed three products the two most prominent being the Help Centre and the Salesforce Chatbot. I led the technical approach in taking the Help Centre from an MVP to a mature Angular application used by customers around the world, and later played a key part in its move to AEM.\n\nOn the chatbot side, our Salesforce developers built the conversation flows and I led the integration of the chatbot into different areas across the British Airways landscape. Below is a summary of some, but not all, of the highlights from my time at British Airways, including technical leadership, architecture and development work across multiple platforms and technologies.',
    ],
    highlights: [
      { title: 'A/B testing', description: 'Designed and developed approximately 10 A/B tests using Adobe Target, leveraging both the Visual Experience Composer (VEC) and embedded Custom Code approaches to validate proposed content and feature enhancements before committing them to sprint development.\n\n Working closely with the Analytics and Monitoring team, I ensured the necessary analytics events were captured to support accurate measurement and reporting. Tests typically ran over a 2–6 week period, depending on usable traffic, with results analysed to determine whether they matched with the tests hypothesis. The majority of experiments resulted in successful changes being adopted into the product, helping drive evidence-based improvements to the customer experience.' },
      { title: 'Proof of Concept Development', description: 'Led the research and development of several POCs exploring technical solutions to support product improvements. The most recent involved surfacing the web-based Salesforce chatbot to users of the new British Airways mobile application.\n\nThis required customising the chatbot using Lightning Web Components replicating the look and feel of the native mobile experience, alongside designing and implementing a two-way messaging mechanism to enable communication between mobile and web environments.\n\nBeyond the technical implementation, I presented the solution to key stakeholders, documented the supporting technical architecture and worked closely with Cyber Assurance, Product Owners and the mobile development team to validate the approach and support its progression towards delivery.' },
      { title: 'Application Migration and Architectural Design', description: 'Played a key technical leadership role in the migration of the Help Centre from a client-side Angular application to AEM-managed static HTML pages. Working alongside two newly onboarded AEM developers, I provided guidance and knowledge transfer across the existing application, explaining feature functionality and overseeing the transition to the new platform.\n\nMy contribution also included creating AEM Content Fragments to support the migrated content, configuring Apache 301 redirects to ensure seamless navigation to replacement pages, and adapting the Angular application from SPA-based routing to traditional HREF navigation supporting the incremental migration.\n\nThis required close collaboration across both development environments to maintain continuity of the customer experience throughout the transition.' },
      { title: 'API Integration and Search Development', description: 'Designed and developed the search integration for the Help Centre, utilising the Swiftype search platform to provide users with relevant content based on search queries.\n\nSwiftype provides two indexing solutions: crawler-based indexing via sitemap configuration and API-driven indexing, where I retrieved structured content from AEM content fragments and then used POST requests to push datasets into Swiftype.\n\nOn the frontend, I integrated the Swiftype search API into the Angular application, retrieving and rendering results based on relevance scoring.' },
      { title: 'Component Architecture and Development', description: 'To resolve an issue of multiple chatbot types being used on 3 different tech stacks (Angular, NextJS, AEM) I built a reusable, framework-agnostic component using TypeScript that could then be installed in the different stacks via NPM or script tag.\n\nThe component included a number of custom features to improve the “out of the box” solution being used at the time. Dynamic chatbot selection, alternative trigger types, user type analysis as well as tracking via Adobe Analytics all came with the initial version of the component, allowing greater flexibility on how the chatbot could be used on the consuming pages.' },
      { title: 'Production Resilience, Observability & Incident Management', description: 'Following an unannounced weekend change to Salesforce endpoints the production chatbot became unavailable to customers. As the SME for chatbot integrations, I led the technical investigation, identifying that the new Salesforce endpoint was being blocked by the Ensighten security configuration. I established the root cause and coordinated the required changes with the relevant teams to restore service. The SLA of the product was then increased to 24 hour support where I led in establishing an incident investigation process from a technical perspective.\n\nWorking with the monitoring team I developed a pro-active event monitoring solution within the chatbot component. The component would identify success and failure at key points in the users journey, dispatching the events to DataDog. Once a baseline was established any drops below a 10% threshold would result in notifications being dispatched to the support team. Synthetic monitoring was also configured within DataDog again triggering notifications to support and key stakeholders in the event of a failure after 3 retries.\n\nEstablishing the ongoing support process I then documented troubleshooting procedures, the different monitoring solutions and delivered knowledge transfer to the 24-hour support team.' },
      { title: 'Salesforce Integration & Agentforce Enablement', description: 'When customers were transferred from the chatbot to a live agent, there was no context provided about their previous interaction. This resulted in agents having to repeat initial questions, creating an unnecessary step in the customer journey. To address this, I introduced Salesforce hidden pre-chat fields into the chatbot initialisation process, allowing relevant customer information to be passed directly to the agent. Initially capturing the page URL, this was expanded to include the customer\'s membership tier, logged-in status and first name, while ensuring the information shared complied with Cyber Assurance requirements.\n\nWorking with the relevant teams I extended the integration to support baggage disruption journeys. I advised on using URL query parameters to pass a unique identifier (GUID) into the chatbot component, implementing the changes required to retrieve the GUID and dispatch it to Salesforce through the hidden pre-chat fields. The Salesforce team then used this information to implement routing logic, allowing customers to be directed into a dedicated baggage disruption chatbot flow.\n\nAs British Airways moved towards Agentforce and AI-driven chatbot capabilities, I was tasked with investigating whether the performance metrics required by the product\'s non-functional requirements (NFRs) could be retrieved. These included average response times and instances where agents were unable to retrieve an answer.\n\nWorking with the Salesforce team I identified how these metrics could be retrieved through API requests. I then designed an AWS Lambda-based solution to retrieve the metrics and expose them through an endpoint integrated with Datadog synthetic monitoring. The proposed architecture was approved and subsequently implemented, providing ongoing visibility into AI agent and sub-agent performance.' },
    ],
    tech: ['Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Node.js', 'GraphQL', 'REST APIs', 'SQL', 'AEM', 'Adobe Target', 'Adobe Analytics', 'Salesforce', 'Agentforce', 'Lightning Web Components', 'Apache', 'CI/CD (Github Actions)', 'Snyk', 'CodeScene', 'npm', 'Datadog', 'Splunk', 'Swiftype']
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
      { title: 'A/B testing', description: 'Mock description. Replace this with real content.' },
      { title: 'POC creation', description: 'Mock description. Replace this with real content.\n\nThis is a second paragraph, made with a blank line.' },
      { title: 'Resilience', description: 'Mock description. Replace this with real content.' },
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
