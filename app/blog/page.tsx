import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { posts } from '@/lib/blog'

export default function BlogIndex() {
  return (
    <>
      <Header />

      <main>
        <section className="blog-hero">
          <div className="container">
            <h1 className="blog-title">Engineering Log</h1>
            <p className="blog-subtitle">
              Notes on outbound infrastructure, deliverability, and verified
              data.
            </p>
          </div>
        </section>

        <section className="blog-list">
          <div className="container">
            <div className="blog-list-inner">
              {posts.map((post) => {
                const soon = post.status === 'coming-soon'

                const cardBody = (
                  <>
                    <div className="blog-post-meta">
                      <span>{post.date}</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h2 className="blog-post-title">{post.title}</h2>
                    <p className="blog-post-summary">{post.summary}</p>
                    <div className="blog-post-footer">
                      {soon ? (
                        <span className="blog-post-tag">Coming Soon</span>
                      ) : (
                        <span className="blog-post-read">Read</span>
                      )}
                    </div>
                  </>
                )

                return soon ? (
                  <div
                    key={post.slug}
                    className="blog-post-card is-coming-soon"
                  >
                    {cardBody}
                  </div>
                ) : (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="blog-post-card"
                  >
                    {cardBody}
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}