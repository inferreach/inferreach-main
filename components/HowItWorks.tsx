'use client'
import { motion } from 'framer-motion'

export default function HowItWorks() {
  const steps = [
    { 
      title: '1. Discover', 
      desc: 'We map your existing systems, identify operational bottlenecks, and define technical requirements.' 
    },
    { 
      title: '2. Architect', 
      desc: 'We design a custom technical solution that fits perfectly around your current infrastructure.' 
    },
    { 
      title: '3. Engineer', 
      desc: 'We build the custom pipelines, API integrations, and automation systems.' 
    },
    { 
      title: '4. Deploy', 
      desc: 'We implement the solution directly into your team\'s actual workflow.' 
    },
    { 
      title: '5. Optimize', 
      desc: 'We monitor performance, resolve edge cases, and continuously improve the system.' 
    },
  ]

  return (
    <section id="process" className="how-it-works">
      <div className="container">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title"
        >
          Implementation Methodology
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="section-subtitle"
        >
          A rigorous engineering approach to solving go-to-market problems.
        </motion.p>

        <div className="steps" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
          {steps.map((step, index) => (
            <motion.div 
              key={step.title} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="step"
            >
              <div className="step-number" style={{ width: '48px', height: '48px', fontSize: '1.2rem' }}>{index + 1}</div>
              <h4 className="mt-4">{step.title}</h4>
              <p className="mt-2 text-sm">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}