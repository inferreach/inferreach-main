import Link from 'next/link'
import { notFound } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { posts, getPost } from '@/lib/blog'

export function generateStaticParams() {
  return posts
    .filter((post) => post.status === 'published')
    .map((post) => ({ slug: post.slug }))
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getPost(slug)

  if (!post || post.status !== 'published') notFound()

  return (
    <>
      <Header />

      <main>
        <article className="blog-post-page">
          <div className="container">
            <div className="blog-post-container">
              <Link href="/blog" className="blog-back">
                Back to Blog
              </Link>

              <div className="blog-post-header">
                <div className="blog-post-meta">
                  <span>{post.date}</span>
                  <span>{post.readTime}</span>
                </div>
                <h1 className="blog-post-heading">{post.title}</h1>
                <p className="blog-post-lead">{post.summary}</p>
              </div>

              <div className="blog-post-body">{post.content}</div>

              <div className="blog-post-cta">
                <p>
                  Want to see the target list we would build for your ICP?{' '}
                  <Link href="/#contact">Get in touch.</Link>
                </p>
              </div>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </>
  )
}