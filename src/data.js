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
  role: 'Senior Software engineer',
  // The word in `highlight` gets the teal underline.
  tagline: 'with a passion for building mobile and web apps people love to use.',
  highlight: 'passion',
  linkedin: 'https://www.linkedin.com/in/marc-davison-57a81ab/',
  github: 'https://github.com/marcdavison',
  email: 'marcdavison77@hotmail.com',
}

// Each block is a sub-heading followed by a paragraph.
export const about = [
  {
    heading: 'IN THE BEGINNING',
    text: 'I landed in the world of programming and software by chance. Whilst enjoying a degree in Media Tech & Production it became clear that the industries of TV, Radio and Print were not the easiest to break into. So I pivoted: I turned my 3 year university stint into a 4 year sandwich degree and landed my first role building eLearning software using an icon-based programming tool called Macromedia Authorware. During this placement the penny dropped and I excelled.\n\nThe process of receiving a problem and architecting my way to an answer was something that I took to like a duck to water and I genuinely love this challenge in our work. After these early steps I continued to grow, working closely with clients such as RBS, BMW and Lloyds Pharmacy. As the technology advanced so did my skillset, and this passion for continuous learning has held me in good stead during my career.',
  },
  {
    heading: 'OUTSIDE THE 9 - 5',
    text: "A tech enthusiast, I build side projects to solidify my learnings as it allows for freedom in the experimentation. From something as small as a currency converter to a full stack application, I enjoy the process of merging technologies to create the end product. My most recent project has been to plan, build and publish PredictTheScore, a mobile application developed in React Native (Expo). Initially built for web in Angular, I've migrated the product to mobile delivery and continued to iterate on features allowing me to integrate some of my early AI learnings. Read more about ",
    link: '#projects',
    linkText: 'PredictTheScore.',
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
      'Technical Lead in the Help CI team at British Airways. Our team managed three products, the two most prominent being the Help Centre and the Salesforce Chatbot. I led the technical approach in taking the Help Centre from an MVP to a mature Angular application used by customers around the world, and later played a key part in its move to AEM.\n\nOn the chatbot side, our Salesforce developers built the conversation flows and I led the integration of the chatbot into different areas across the British Airways landscape. Below is a summary of some of the highlights from my time at British Airways, including technical leadership, architecture and development work across multiple platforms and technologies.',
    ],
    highlights: [
      { title: 'Component Architecture and Development', description: 'To resolve an issue of multiple chatbot types being used on 3 different tech stacks (Angular, Next.js, AEM) I built a reusable, framework-agnostic component using TypeScript that could then be installed in the different stacks via NPM or script tag.\n\nThe component included a number of custom features to improve the “out of the box” solution being used at the time. Dynamic chatbot selection, alternative trigger types, user type analysis as well as tracking via Adobe Analytics all came with the initial version of the component, allowing greater flexibility on how the chatbot could be used on the consuming pages.' },
      { title: 'Production Resilience, Observability & Incident Management', description: 'Following an unannounced weekend change to Salesforce endpoints, the production chatbot became unavailable to customers. As the SME for chatbot integrations, I led the technical investigation, identifying that the new Salesforce endpoint was being blocked by a security configuration. I established the root cause and coordinated the required changes with the relevant teams to restore service. The SLA of the product was then increased to 24 hour support where I led in establishing an incident investigation process from a technical perspective.\n\nWorking with the monitoring team, I developed a proactive event monitoring solution within the chatbot component. The component would identify success and failure at key points in the user\'s journey, dispatching the events to Datadog. Once a baseline was established, any drops below a 10% threshold would result in notifications being dispatched to the support team. Synthetic monitoring was also configured within Datadog, again triggering notifications to support and key stakeholders in the event of a failure after 3 retries.\n\nEstablishing the ongoing support process, I then documented troubleshooting procedures, the different monitoring solutions and delivered knowledge transfer to the 24-hour support team.' },
      { title: 'Application Migration and Architectural Design', description: 'Played a key technical leadership role in the migration of the Help Centre from a client-side Angular application to AEM-managed static HTML pages. Working alongside two newly onboarded AEM developers, I provided guidance and knowledge transfer across the existing application, explaining feature functionality and overseeing the transition to the new platform.\n\nMy contribution also included creating AEM Content Fragments to support the migrated content, configuring Apache 301 redirects to ensure seamless navigation to replacement pages, and adapting the Angular application from SPA-based routing to traditional HREF navigation supporting the incremental migration.\n\nThis required close collaboration across both development environments to maintain continuity of the customer experience throughout the transition.' },
      { title: 'A/B testing', description: 'Designed and developed approximately 10 A/B tests using Adobe Target, leveraging both the Visual Experience Composer (VEC) and embedded Custom Code approaches to validate proposed content and feature enhancements before committing them to sprint development.\n\n Working closely with the Analytics and Monitoring team, I ensured the necessary analytics events were captured to support accurate measurement and reporting. Tests typically ran over a 2–6 week period, depending on usable traffic, with results analysed to determine whether they matched the test\'s hypothesis. The majority of experiments resulted in successful changes being adopted into the product, helping drive evidence-based improvements to the customer experience.' },
      { title: 'Proof of Concept Development', description: 'Led the research and development of several POCs exploring technical solutions to support product improvements. The most recent involved surfacing the web-based Salesforce chatbot to users of the new British Airways mobile application.\n\nThis required customising the chatbot using Lightning Web Components, replicating the look and feel of the native mobile experience, alongside designing and implementing a two-way messaging mechanism to enable communication between mobile and web environments.\n\nBeyond the technical implementation, I presented the solution to key stakeholders, documented the supporting technical architecture and worked closely with Cyber Assurance, Product Owners and the mobile development team to validate the approach and support its progression towards delivery.' },
      { title: 'API Integration and Search Development', description: 'Designed and developed the search integration for the Help Centre, utilising the Swiftype search platform to provide users with relevant content based on search queries.\n\nSwiftype provides two indexing solutions: crawler-based indexing via sitemap configuration and API-driven indexing, where I retrieved structured content from AEM content fragments and then used POST requests to push datasets into Swiftype.\n\nOn the frontend, I integrated the Swiftype search API into the Angular application, retrieving and rendering results based on relevance scoring.' },
      { title: 'Salesforce Pre-Chat Context & Routing', description: 'When customers were transferred from the chatbot to a live agent, there was no context provided about their previous interaction. This resulted in agents having to repeat initial questions, creating an unnecessary step in the customer journey. To address this, I introduced Salesforce hidden pre-chat fields into the chatbot initialisation process, allowing relevant customer information to be passed directly to the agent. Initially capturing the page URL, this was expanded to include the customer\'s membership tier, logged-in status and first name, while ensuring the information shared complied with Cyber Assurance requirements.\n\nWorking with the relevant teams, I extended the integration to support baggage disruption journeys. I advised on using URL query parameters to pass a unique identifier (GUID) into the chatbot component, implementing the changes required to retrieve the GUID and dispatch it to Salesforce through the hidden pre-chat fields. The Salesforce team then used this information to implement routing logic, allowing customers to be directed into a dedicated baggage disruption chatbot flow.' },
      { title: 'Agentforce Performance Monitoring', description: 'As British Airways moved towards Agentforce and AI-driven chatbot capabilities, I was tasked with investigating whether the performance metrics required by the product\'s non-functional requirements (NFRs) could be retrieved. These included average response times and instances where agents were unable to retrieve an answer.\n\nWorking with the Salesforce team, I identified how these metrics could be retrieved through API requests. I then designed an AWS Lambda-based solution to retrieve the metrics and expose them through an endpoint integrated with Datadog synthetic monitoring. The proposed architecture was approved and subsequently implemented, providing ongoing visibility into AI agent and sub-agent performance.' },
    ],
    tech: ['Angular', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Node.js', 'GraphQL', 'REST APIs', 'SQL', 'AEM', 'Adobe Target', 'Adobe Analytics', 'Salesforce', 'Agentforce', 'Lightning Web Components', 'Apache', 'CI/CD (GitHub Actions)', 'Snyk', 'CodeScene', 'npm', 'Datadog', 'Splunk', 'Swiftype']
  },
  {
    start: 'June 2013',
    end: 'Dec 2021',
    role: 'Senior developer',
    company: 'SaleCycle',
    url: 'https://www.salecycle.com/',
    points: ['Worked as a Senior Developer within the implementation team, developing and maintaining TypeScript tracking scripts deployed across client e-commerce websites. These scripts captured customer behaviour throughout the shopping journey, including basket activity, customer information and completed transactions. The data collected supported SaleCycle\'s remarketing solutions, initially through email campaigns and later through onsite remarketing, helping clients re-engage customers who had not completed their purchases.',
      'Responsibilities also included supporting the creation of remarketing email templates using Handlebars and developing HTML and CSS for personalised onsite experiences. My role expanded to include mentoring developers, liaising with clients to enhance confidence and understanding of the solution and providing out of hours support via a rota-based system. I also independently developed internal tools to improve reporting and streamline the creation of onsite consent capture solutions, receiving an initiative award in recognition of these contributions.'
    ],
    highlights: [
      { title: 'Client Integrations & Implementation Delivery', description: 'Successfully delivered over 100 integrations across client websites spanning a range of industries, including retail, aviation, car hire and rental, insurance and banking. Each integration required adapting the TypeScript tracking scripts to work within the client\'s existing website, capturing customer behaviour, basket information and transaction completions.\n\nWorking across different platforms and website architectures, I was responsible for ensuring the integrations captured the required information accurately and supported SaleCycle\'s remarketing solutions.' },
      { title: 'Reporting Automation & Process Improvement', description: 'Identified an opportunity to improve a monthly reporting process used by the Account Management team. The existing process involved manually converting spreadsheet data provided by the Data team into graphs and charts that could be shared with clients, taking each consultant approximately eight hours each month.\n\nI independently designed and developed a Node.js application to automate the process, allowing the Account Management team to transform the supplied data into usable reports. This reduced the monthly task from approximately eight hours to around 20 minutes per consultant, saving a team of around seven consultants more than 50 hours a month in total, significantly reducing manual effort whilst also improving the format and efficiency of client reporting.' },
      { title: 'Consent Management & Internal Tool Development', description: 'At the request of the Head of Design, I independently designed and developed an Angular-based tool to simplify the creation of onsite consent capture solutions. Previously, producing these solutions required manual HTML and CSS development, creating additional work for the design team.\n\nThe tool allowed designers to generate customised consent dialogs in a matter of minutes, configuring the appearance and consent options to match individual client websites. This enabled the design team to produce consent capture solutions without requiring ongoing developer involvement, while supporting the business\'s evolving GDPR requirements.\n\nBoth internal tools were developed independently, with the contributions recognised through an internal initiative award.' },
    ],
    tech: ['JavaScript', 'TypeScript', 'SQL', 'AWS CloudWatch', 'Handlebars', 'Cucumber', 'Angular', 'Node.js'],
  },
  {
    start: 'August 2011',
    end: 'June 2013',
    role: 'Web Developer',
    company: 'Insight Digital Media',
    url: 'https://www.idml.com/',
    points: ['Employed by Insight Digital Media, I was responsible for building several customer facing websites for companies based in the financial sector. Taking Photoshop designs I would initially build dynamic websites using Joomla before the company transitioned to using WordPress, allowing for a simple blogging platform for our clients. When required I would also generate email campaigns and schedule these within our daily workflows.',
      'Gaining further exposure to both CMS tools, I was able to adapt quickly, building out custom functionality with both JavaScript on the front-end and PHP on the backend when required.'
    ],
    highlights: [
      { title: 'Platform Adaptation & Cross-Training', description: 'Successfully adapted to and became proficient in using Joomla and WordPress CMS platforms, enabling the development of dynamic websites for various clients.' },
    ],
    tech: ['JavaScript', 'jQuery', 'CSS', 'PHP', 'Joomla', 'WordPress'],
  },
  {
    start: '2006',
    end: 'August 2011',
    role: 'Freelance Web Developer',
    points: ['I worked as a freelance web developer, completing several sites within budget. As a programming enthusiast, I experimented with different technologies and architectures building personal projects.'],
    highlights: [
      { title: 'Healthcare Portal Development', description: 'During my freelance period, I helped develop a healthcare portal for the NHS Primis+ project. Working as part of a small team, I was responsible for creating both static and dynamic content aimed at providing training and support information to NHS primary care staff.' },
    ],
    tech: ['JavaScript', 'jQuery', 'CSS', 'PHP', 'Flash', 'ActionScript', 'HTML'],
  },
  {
    start: 'September 2000',
    end: '2006',
    role: 'Graduate eLearning Developer',
    company: 'BYG Systems',
    url: 'https://bygsystems.com/',
    points: ['Initially employed as a Graduate Developer, I eventually became a Technical Lead on a majority of my projects. Our clients included such well known brands as BMW, IKEA and RBS. As well as learning new tools and programming languages, I would undertake other responsibilities as and when projects required. Contributing to team and client meetings, leading a small team of junior developers or visiting clients to perform onsite maintenance are all tasks I performed.'],
    highlights: [
      { title: 'Platform Transition', description: 'As the industry evolved, so did our delivery methods. Initially working in Authorware to deliver via CD-ROM, the company moved into web-based delivery, where I began my journey into web-based technologies such as HTML, CSS, JavaScript and JSP.' },
      { title: 'Remote Client Support', description: 'As the SME on our products I would be called upon to provide autonomous onsite support to clients across the country including the Royal Bank of Scotland and Lloyds Pharmacy.' },
    ],
    tech: ['Macromedia Authorware', 'Flash', 'ActionScript', 'JavaScript', 'HTML', 'CSS', 'JSP'],
  },
  {
    start: 'September 1998',
    end: 'July 1999',
    role: 'CBT Junior Courseware Developer',
    company: 'VEGA Systems',
    url: '',
    points: ['Learning Macromedia Authorware to a standard to develop courseware modules.'],
    highlights: [
      { title: 'Platform Adaptation', description: 'Due to the speed of my learning, I was entrusted with a move to the Bristol office to work as part of a team on a MOD-based client.' },
    ],
    tech: ['Macromedia Authorware'],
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
    tech: ['React Native', 'Expo', 'Firebase', 'Firestore', 'Cloud Functions', 'Scheduled Functions', 'Authentication', 'Agent LLM', 'PostHog'],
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
    items: [ 'VS Code', 'GitHub', 'GitLab', 'Postman', 'Teamsite', 'Adobe Experience Manager', 'Salesforce', 'SQL Server Management Studio', 'Joomla', 'WordPress'],
  },
  {
    group: 'AI Assisted Development',
    items: [ 'Claude'],
  },
  {
    group: 'Frontend & Mobile',
    items: [ 'Angular', 'React', 'React Native (Expo)', 'Next.js'],
  },
  {
    group: 'Backend & APIs',
    items: ['Node.js', 'Express', 'ASP', 'JSP', 'GraphQL'],
  },
  {
    group: "Databases & Backend Services",
    items: ['SQL', 'Firebase', 'Firestore', 'MongoDB'],
  },
  {
    group: 'Cloud, DevOps & Architecture',
    items: ['GCP', 'AWS', 'CI/CD', 'Serverless'],
  },
  {
    group: 'Testing and Automation',
    items: ['Playwright', 'Cypress', 'Cucumber'],
  },
  {
    group: 'Observability & Analytics',
    items: ['Splunk', 'Datadog', 'PostHog', 'Google Analytics', 'Adobe Analytics'],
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
