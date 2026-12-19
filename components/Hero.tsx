'use client'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-content">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="badge"
          >
            Technical GTM Engineering & Implementation
          </motion.span>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Engineering the infrastructure <br className="hidden md:block" />
            behind modern <span className="text-amber">go-to-market</span> operations.
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Inferreach designs, builds, and operates custom GTM infrastructure, data pipelines, and intelligent automation systems that help B2B companies scale with reliable, connected technology.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="hero-actions"
          >
            <a href="https://calendly.com/hello-inferreach/quick-call-next-steps" target="_blank" rel="noopener noreferrer" className="btn-primary">
              Discuss Your Infrastructure
            </a>
            <a href="#services" className="btn-secondary">
              Explore Our Approach
            </a>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hero-image"
        >
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="live-dashboard"
          >
            <div className="dashboard-header">
              <div className="dashboard-live">
                <span className="live-pulse"></span>
                System Architecture
              </div>
              <span className="dashboard-growth">Active</span>
            </div>
            
            {/* Abstract Architecture Visualization */}
            <div className="architecture-viz">
              <div className="arch-node">Source Data</div>
              <div className="arch-line"></div>
              <div className="arch-node highlight">Inferreach API</div>
              <div className="arch-line"></div>
              <div className="arch-node">CRM Sync</div>
            </div>

            <div className="activity-feed mt-6">
              <div className="activity-item">
                <span className="text-green-400">●</span> API connection healthy
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}