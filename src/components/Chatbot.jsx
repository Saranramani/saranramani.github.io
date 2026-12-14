import { useEffect } from 'react'
import { createChatbot } from '../../packages/folio-chat/src/index.js'
import { profile } from '../data'
import { buildKnowledge } from '../chatKnowledge'

// Mounts the folio-chat widget. Fully local by default (no key needed).
// To turn on Gemini answers, deploy chatbot-worker/ and set VITE_CHAT_ENDPOINT (see README).
export default function Chatbot() {
  useEffect(() => {
    const endpoint = import.meta.env.VITE_CHAT_ENDPOINT || ''
    const bot = createChatbot({
      name: `Ask about ${profile.shortName}`,
      owner: profile.shortName,
      initials: 'SR',
      subtitle: endpoint ? 'AI assistant · Powered by Gemini' : 'Answers from this portfolio',
      greeting: `Hi! I can answer questions about ${profile.shortName}'s experience, skills and projects. Try one of these:`,
      suggestions: [
        `What's ${profile.shortName}'s tech stack?`,
        'Tell me about Campsite360',
        'What Claude certifications are completed?',
        `Is ${profile.shortName} open to new roles?`,
      ],
      knowledge: buildKnowledge(),
      contact: `Not what you were looking for? Email [${profile.email}](mailto:${profile.email}).`,
      launcherLabel: 'Ask AI about me',
      disclaimer: endpoint ? `AI answers can be wrong. Please confirm important details with ${profile.shortName}.` : '',
      endpoint,
      theme: { accent: '#22d3ee', accent2: '#a78bfa' },
    })
    return () => bot.destroy()
  }, [])
  return null
}
