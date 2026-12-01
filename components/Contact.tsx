'use client'
import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title"
        >
          Ready to engineer your GTM infrastructure?
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="section-subtitle"
        >
          Let's discuss your current systems and identify the technical bottlenecks holding back your operations.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="contact-cta"
        >
          <a href="https://calendly.com/hello-inferreach/30-minute-audit-call" target="_blank" rel="noopener noreferrer" className="btn-primary">
            Discuss Your Infrastructure →
          </a>
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="contact-note"
        >
          Or email us directly at <a href="mailto:hello@inferreach.com">hello@inferreach.com</a>
        </motion.p>
      </div>
    </section>
  )
}