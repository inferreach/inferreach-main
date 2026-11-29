'use client'
import { motion } from 'framer-motion'
import { Code2, ShieldCheck, Box, RefreshCw } from 'lucide-react'

export default function Capabilities() {
  const principles = [
    { icon: Code2, title: 'Custom-Built', desc: 'Solutions built for your stack, not generic automation templates.' },
    { icon: ShieldCheck, title: 'Reliable', desc: 'Maintainable infrastructure with error handling and observability.' },
    { icon: Box, title: 'API-First', desc: 'Integrations that connect your disconnected business systems securely.' },
    { icon: RefreshCw, title: 'Production Ready', desc: 'Full deployment, ongoing support, and continuous operational efficiency.' },
  ]

  const stack = [
    'Python', 'SQL', 'PostgreSQL', 'REST APIs', 'AWS', 'Docker', 
    'HubSpot', 'Salesforce', 'OpenAI', 'Anthropic', 'Make', 'n8n'
  ]

  return (
    <section id="capabilities" className="capabilities-section">
      <div className="container">
        <div className="section-header">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Engineering Principles
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-subtitle"
          >
            We build technical systems with the same rigor as a software engineering team.
          </motion.p>
        </div>

        {/* Engineering Principles Grid */}
        <div className="principles-grid">
          {principles.map((item, index) => (
            <motion.div 
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="principle-card"
            >
              <item.icon size={24} className="principle-icon" />
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Tech Stack Pills */}
        <div className="tech-stack-container">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="tech-stack-label"
          >
            Technical Ecosystem
          </motion.p>
          <div className="tech-stack-list">
            {stack.map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="tech-pill"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}