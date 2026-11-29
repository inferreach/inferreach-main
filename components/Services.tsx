'use client'
import { motion } from 'framer-motion'
import { Database, Server, Cpu, Network, Activity } from 'lucide-react'

const services = [
  {
    icon: Server,
    title: 'GTM Engineering',
    description: 'Custom outbound infrastructure, workflow automation, and sales operations systems built from the ground up.',
  },
  {
    icon: Database,
    title: 'Data Engineering',
    description: 'Data extraction, enrichment, cleaning, validation, deduplication, and synchronization across your entire stack.',
  },
  {
    icon: Cpu,
    title: 'AI-Powered Automation',
    description: 'Intelligent lead qualification, company research, classification, and AI-assisted workflows wired directly into your ops.',
  },
  {
    icon: Network,
    title: 'Systems Integration',
    description: 'CRM integrations, custom API development, email infrastructure, and connecting disconnected business systems.',
  },
  {
    icon: Activity,
    title: 'Managed Infrastructure',
    description: 'Deployment, monitoring, maintenance, optimization, and ongoing technical support for your critical pipelines.',
  },
]

export default function Services() {
  return (
    <section id="services" className="services">
      <div className="container">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title"
        >
          Core Engineering Services
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="section-subtitle"
        >
          We don't provide generic templates. We engineer reliable, maintainable infrastructure tailored to your existing tech stack.
        </motion.p>

        <div className="service-grid">
          {services.map((service, index) => (
            <motion.div 
              key={service.title} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="service-card"
            >
              <div className="service-icon">
                <service.icon size={24} />
              </div>
              <div>
                <h3>{service.title}</h3>
                <p className="mt-3">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}