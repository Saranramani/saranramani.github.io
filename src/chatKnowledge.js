// Builds the chatbot's knowledge from data.js so the site and the bot never disagree.
// Add extra Q&A at the bottom (the `extra` list) for things that are not on the page itself.
import { profile, stats, project, assistantProject, job, achievements, education, skills, skillCategories, certList, certIssuer } from './data'

const S = profile.shortName
const list = (a) => a.join(', ')

// `gemini: true` is used for the Gemini system prompt (see scripts/build-chat-context.mjs) and when the widget talks to Gemini.
export function buildKnowledge({ gemini = false } = {}) {
  const k = []

  k.push({
    title: `About ${S}`,
    questions: [`Who is ${S}?`, 'Tell me about yourself', 'What does he do?', 'Introduce him'],
    keywords: ['about', 'who', 'developer', 'summary', 'introduction', profile.role.toLowerCase()],
    answer: `**${profile.name}** is a **${profile.role}** based in ${profile.location} (native of ${profile.native}). ${profile.summary}`,
    link: '#about',
  })

  k.push({
    title: 'Contact',
    questions: [`How can I contact ${S}?`, 'How do I reach him?', 'What is his email?', 'LinkedIn', 'GitHub'],
    keywords: ['contact', 'email', 'mail', 'linkedin', 'github', 'reach', 'message', 'connect', 'social'],
    answer:
      `You can reach ${S} here:\n\n- Email: [${profile.email}](mailto:${profile.email})\n- LinkedIn: [${profile.linkedin.replace('https://', '')}](${profile.linkedin})` +
      (profile.github ? `\n- GitHub: [${profile.github.replace('https://', '')}](${profile.github})` : ''),
    link: '#contact',
  })

  k.push({
    title: 'Hiring and availability',
    questions: [`Is ${S} available for hire?`, 'Is he open to opportunities?', 'Can I hire him?', 'Is he looking for a job?'],
    keywords: ['hire', 'hiring', 'available', 'availability', 'opportunity', 'opportunities', 'open', 'job', 'freelance', 'recruit'],
    answer: `Yes, ${S} is open to new opportunities, especially full-stack roles with React and Django. The best way to start the conversation is by email: [${profile.email}](mailto:${profile.email}).`,
    link: '#contact',
  })

  k.push({
    title: 'Résumé',
    questions: ['Where can I download the resume?', 'Do you have a CV?'],
    keywords: ['resume', 'cv', 'download', 'pdf'],
    answer: `You can download ${S}'s résumé as a PDF: [Download résumé](${profile.resume}).`,
  })

  k.push({
    title: 'Location and time zone',
    questions: ['Where is he based?', 'Where does he live?', 'What time zone?', 'Where is he from?', 'What is his native place?'],
    keywords: ['location', 'located', 'based', 'city', 'india', 'timezone', 'time zone', 'ist', 'live', 'lives', 'native', 'hometown', 'erode', 'chennai', 'from'],
    answer: `${S} lives and works in **${profile.location}** (IST, UTC+5:30). Native place: **${profile.native}**. ${S} handles US clients directly.`,
    link: '#about',
  })

  k.push({
    title: 'Phone number',
    questions: ['What is his phone number?', 'Can I call him?'],
    keywords: ['phone', 'number', 'call', 'mobile', 'whatsapp'],
    answer: `${S} doesn't list a phone number on the site. Please email [${profile.email}](mailto:${profile.email}) or message on [LinkedIn](${profile.linkedin}) and ${S} will reply.`,
    link: '#contact',
  })

  k.push({
    title: `Current role at ${job.company}`,
    questions: ['Where does he work?', 'What is his current job?', 'Which company does he work for?', 'Current role'],
    keywords: ['company', 'employer', 'work', 'working', 'job', 'role', 'current', 'currently', 'position', 'e2'],
    answer: `${S} works as a **${profile.role}** at **${job.company}** (${job.period}, ${job.location}) on the **${job.project}** project. ${S} builds both the React front end and the Django REST back end.`,
    link: '#experience',
  })

  k.push({
    title: 'Designation',
    questions: ['What is his designation?', 'What is his official job title?', 'What is his title on the payslip?', 'Is he a programmer?', 'What is his official role?'],
    keywords: ['designation', 'title', 'official', 'officially', 'programmer', 'payslip', 'position', 'role'],
    answer: `${S}'s official designation at ${job.company} is **${job.role}** (${job.alt}).`,
    link: '#experience',
  })

  k.push({
    title: 'Years of experience',
    questions: ['How many years of experience?', 'How experienced is he?'],
    keywords: ['years', 'experience', 'experienced', 'seniority', 'senior', 'junior'],
    answer: `${S} has **3.5+ years** of hands-on experience building and maintaining production web applications (since ${job.period.split('—')[0].trim()}).`,
    link: '#experience',
  })

  k.push({
    title: `${project.name}: the main project`,
    questions: [`What is ${project.name}?`, 'What projects has he built?', 'Tell me about his work', 'What did he build?'],
    keywords: ['project', 'projects', 'campsite360', 'campsite', 'campground', 'booking', 'product', 'platform', 'saas', 'portfolio', 'built'],
    answer: `**${project.name}**: ${project.tagline.toLowerCase()}. ${project.description}\n\nStack: ${list(project.tags)}.`,
    link: '#work',
  })

  for (const a of achievements) {
    k.push({
      title: a.title,
      keywords: ['achievement', 'accomplishment', 'built', 'experience', project.name.toLowerCase(), ...(a.keywords || [])],
      answer: a.text,
      link: '#experience',
    })
  }

  k.push({
    title: 'Key numbers',
    questions: ['What are his achievements?', 'Any metrics?', 'Impact'],
    keywords: ['stats', 'metrics', 'numbers', 'achievements', 'impact', 'results', 'highlights'],
    answer: stats.map((s) => `- **${s.prefix || ''}${s.value}${s.suffix}** ${s.label}`).join('\n'),
    link: '#about',
  })

  // One entry per skill category, plus one overall.
  for (const c of skillCategories.filter((c) => c !== 'All' && c !== 'AI Tools')) {
    const names = skills.filter((s) => s.cat === c).map((s) => s.name)
    k.push({
      title: `${c} skills`,
      questions: [`What ${c.toLowerCase()} skills does he have?`],
      keywords: [c.toLowerCase(), 'skills', 'technologies', 'stack', 'tools', ...names.map((n) => n.toLowerCase())],
      answer: `**${c}:** ${list(names)}.`,
      link: '#skills',
    })
  }
  const aiTools = skills.filter((s) => s.cat === 'AI Tools').map((s) => s.name)
  k.push({
    title: 'AI tools',
    questions: ['What AI tools does he use?', 'Does he use ChatGPT?', 'Does he use Claude Code?', 'Does he know generative AI?'],
    keywords: ['ai', 'tools', 'tool', 'artificial', 'intelligence', 'genai', 'generative', 'llm', 'claude', 'chatgpt', 'code', 'mcp', 'cowork', 'assistant', 'productivity'],
    answer: `${S} uses AI tools hands-on to build and ship faster: ${list(aiTools)}. ${S} has also completed Anthropic Academy courses on Claude, Claude Code and MCP, and is now moving into generative AI work (the assistant on this site is the first project).`,
    link: '#skills',
  })

  k.push({
    title: 'Tech stack and skills',
    questions: ['What technologies does he know?', 'What is his tech stack?', 'What are his skills?', 'Which languages does he use?'],
    keywords: ['skills', 'tech', 'stack', 'technologies', 'languages', 'tools', 'frameworks', 'know', 'programming'],
    answer: `${S}'s core stack is **React, Redux, Python, Django and Django REST Framework**, with MySQL/MariaDB databases, Stripe Connect payments and AWS (S3, CloudFront). Testing is done with PyTest, Jest and React Testing Library.\n\nAsk about a category: frontend, backend, database, cloud, testing or AI tools.`,
    link: '#skills',
  })

  k.push({
    title: 'Education',
    questions: ['Where did he study?', 'What is his degree?', 'What is his CGPA?', 'Education'],
    keywords: ['education', 'degree', 'college', 'university', 'graduated', 'study', 'cgpa', 'engineering', 'ece', 'school'],
    answer: `${S} holds a **${education.degree}** from ${education.school} (${education.period}), CGPA **${education.grade.replace('CGPA ', '')}**.`,
    link: '#about',
  })

  if (certList.length) {
    k.push({
      title: 'Certifications',
      questions: ['What certifications does he have?', 'Is he certified?', 'Any courses?', 'Claude certifications', 'Anthropic courses'],
      keywords: ['certification', 'certifications', 'certificate', 'certificates', 'certified', 'course', 'courses', 'credential', 'claude', 'anthropic', 'mcp', 'learning', 'ai'],
      answer: `${S} has completed these ${certList.length} courses${certList.every((c) => !c.issuer) ? ` with ${certIssuer}` : ''}:\n\n` + certList.map((c) => `- **${c.title}**`).join('\n'),
      link: '#certifications',
    })
  }

  k.push({
    title: `${assistantProject.name}: this chatbot`,
    questions: ['Who built this chatbot?', 'How does the chatbot work?', 'Is this AI?', 'Does Saran know generative AI?'],
    keywords: ['chatbot', 'bot', 'assistant', 'ai', 'genai', 'generative', 'gemini', 'llm', 'rag', 'retrieval', 'prompt', 'built', 'works', 'claude'],
    answer: `${assistantProject.description}\n\nHighlights:\n\n` + assistantProject.points.map((p) => `- ${p}`).join('\n'),
    link: '#work',
  })

  k.push({
    title: 'Testing practices',
    questions: ['Does he write tests?', 'Does he do TDD?'],
    keywords: ['test', 'testing', 'tdd', 'pytest', 'jest', 'quality', 'coverage', 'unit', 'integration'],
    answer: `${S} follows test-driven development: unit and integration tests on the front end (React Testing Library, Jest) and back end (PyTest with Coverage).`,
    link: '#experience',
  })

  k.push({
    title: 'Clients and collaboration',
    questions: ['Has he worked with clients?', 'Can he work independently?'],
    keywords: ['client', 'clients', 'usa', 'team', 'independent', 'communication', 'collaborate', 'ownership'],
    answer: `${S} handles US clients directly, has trained junior developers, and owns features end to end: React UI, Django REST APIs, database design, background jobs and tests. ${S} is also comfortable digging into unfamiliar code and solving hard problems independently.`,
    link: '#about',
  })

  k.push({
    title: 'How this website was built',
    questions: ['How was this site built?', 'What is this portfolio made with?'],
    keywords: ['website', 'site', 'built', 'made', 'react', 'vite', 'framer', 'motion', 'hosting', 'github pages', 'design'],
    answer: gemini
      ? 'This portfolio is built with **React 19, Vite and Framer Motion**, hosted free on **GitHub Pages**. The chat assistant is powered by **Google Gemini** through a small Cloudflare Worker, and answers only from the information on this site.'
      : 'This portfolio is built with **React 19, Vite and Framer Motion**, hosted free on **GitHub Pages**. The chat assistant runs in your browser and answers only from the information on this site.',
  })

  return k
}
