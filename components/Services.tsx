'use client'
import { motion } from 'framer-motion'
import { Target, Server, Database } from 'lucide-react'

const services = [
  {
    icon: Target,
    title: 'Managed Outbound Pod',
    badge: 'Immediate Pipeline',
    mostPopular: true,
    pricePrefix: 'Starting at',
    priceAmount: '$3,500',
    priceSuffix: '/ month',
    description: 'A fully managed outbound engine. We build the lists, write the sequences, and book meetings with your exact ICP.',
    features: [
      '1,000 verified contacts/mo',
      'Dedicated domain warmup',
      'Custom copy & A/B testing'
    ],
    cta: 'Book a Pilot →'
  },
  {
    icon: Server,
    title: 'GTM Engineering',
    badge: 'Ongoing Ops',
    mostPopular: false,
    pricePrefix: 'Starting at',
    priceAmount: '$3,500',
    priceSuffix: '/ month',
    description: 'Custom outbound infrastructure, workflow automation, and sales operations systems built from the ground up.',
    features: [
      'HubSpot / Salesforce setup',
      'Clay workflow automation',
      'Custom data routing'
    ],
    cta: 'Discuss Architecture →'
  },
  {
    icon: Database,
    title: 'Data Engineering',
    badge: 'Scaling Teams',
    mostPopular: false,
    pricePrefix: 'Starting at',
    priceAmount: '$2,500',
    priceSuffix: '(One-time)',
    description: 'Data extraction, enrichment, cleaning, validation, deduplication, and synchronization across your entire stack.',
    features: [
      'Waterfall enrichment',
      'Email verification APIs',
      'CRM deduplication'
    ],
    cta: 'Fix Your Data →'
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

        <div className="service-grid three-col">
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
              
              <div className="service-content">
                <h3>{service.title}</h3>
                
                <div className="service-badge-row">
                  {service.mostPopular && (
                    <span className="most-popular-tag">Most Popular</span>
                  )}
                  <span className="service-badge">{service.badge}</span>
                </div>
                
                {/* Pricing Block */}
                <div className="service-price-block">
                  <span className="price-prefix">{service.pricePrefix}</span>
                  <div className="price-main">
                    <span className="price-amount">{service.priceAmount}</span>
                    <span className="price-suffix">{service.priceSuffix}</span>
                  </div>
                </div>

                <p className="service-desc">{service.description}</p>

                <ul className="service-features">
                  {service.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>

                <a href="https://calendly.com/hello-inferreach/30-minute-audit-call" target="_blank" rel="noopener noreferrer" className="service-cta">
                  {service.cta}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}