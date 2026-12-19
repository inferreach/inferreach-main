'use client'

import { useState } from 'react'
import Link from 'next/link'
import Logo from '@/components/Logo'

const CALENDLY_URL =
  'https://calendly.com/hello-inferreach/quick-call-next-steps'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header>
      <div className="container header-inner">
        <Link href="/" className="logo" onClick={closeMenu}>
          <Logo />
          <span className="logo-text"></span>
        </Link>

        {/* Desktop nav */}
        <nav className="desktop-nav">
          <Link href="/#who-its-for">Who it&apos;s for</Link>
          <Link href="/#services">Services</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/#how-it-works">How it works</Link>
          <Link href="/#faq">FAQ</Link>
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Book a call
          </a>
        </nav>

        {/* Mobile controls */}
        <div className="mobile-header-controls">
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-cta btn-outline"
          >
            Book Call
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className={`hamburger${menuOpen ? ' is-open' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="mobile-menu">
          <div className="container mobile-menu-inner">
            <Link href="/#who-its-for" onClick={closeMenu}>
              Who it&apos;s for
            </Link>
            <Link href="/#services" onClick={closeMenu}>
              Services
            </Link>
            <Link href="/blog" onClick={closeMenu}>
              Blog
            </Link>
            <Link href="/#how-it-works" onClick={closeMenu}>
              How it works
            </Link>
            <Link href="/#faq" onClick={closeMenu}>
              FAQ
            </Link>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-menu-cta"
              onClick={closeMenu}
            >
              Book a Call -&gt;
            </a>
          </div>
        </div>
      )}
    </header>
  )
}