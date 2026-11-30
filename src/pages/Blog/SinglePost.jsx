import { useParams, Link, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { blogPosts } from '../../data/blogPosts'
import { formatDate } from '../../utils/formatDate'
import Button from '../../components/UI/Button'
import './SinglePost.css'

function SinglePost() {
  const { id } = useParams()
  const navigate = useNavigate()
  const post = blogPosts.find((item) => String(item.id) === String(id))

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (!post) {
    return (
      <div className="single-post-page">
        <div className="container">
          <div className="post-not-found">
            <h2>Article Not Found</h2>
            <p>The article you’re looking for doesn’t exist.</p>
            <Link to="/blog">
              <Button>Back to Insights</Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const relatedPosts = blogPosts
    .filter((item) => item.category === post.category && item.id !== post.id)
    .slice(0, 3)

  const paragraphs = post.content.split('\n\n')

  return (
    <div className="single-post-page">
      <div className="post-header-image">
        <img src={post.image} alt={post.title} />
        <div className="post-header-overlay"></div>
      </div>

      <article className="container">
        <div className="post-content-wrapper">
          <div className="post-breadcrumb">
            <Link to="/">Home</Link> / <Link to="/blog">Insights</Link> / {post.title}
          </div>

          <div className="post-header">
            <span className="post-category-badge">{post.category}</span>
            <h1>{post.title}</h1>
            
            <div className="post-meta-info">
              <div className="post-author-info">
                <img src={post.authorImage} alt={post.author} className="author-avatar" />
                <div>
                  <div className="author-name">{post.author}</div>
                  <div className="author-title">{post.authorTitle}</div>
                </div>
              </div>
              <div className="post-date-info">
                <span className="post-date">{formatDate(post.date)}</span>
                <span className="post-read-time">{post.readTime}</span>
              </div>
            </div>
          </div>

          <div className="post-content">
            <p className="post-excerpt">{post.excerpt}</p>
            
            <div className="post-body">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}

              <blockquote>
                “Reliable supply is built on clear communication, verified quality, and 
                delivery you can plan around.”
              </blockquote>

              <h2>Need Help With Your Next Order?</h2>
              <p>
                If you are sourcing goods, planning a bulk order, or looking for a dependable 
                supply partner, our team is ready to help. Contact J&amp;D General Trading 
                Company for a quotation or to discuss your requirements.
              </p>
            </div>

            <div className="post-footer">
              <div className="post-tags">
                <strong>Tags:</strong>
                <span className="tag">{post.category}</span>
                <span className="tag">Trading</span>
                <span className="tag">South Sudan</span>
              </div>

              <div className="post-share">
                <strong>Share:</strong>
                <button className="share-btn">Facebook</button>
                <button className="share-btn">Twitter</button>
                <button className="share-btn">LinkedIn</button>
              </div>
            </div>
          </div>
        </div>

        {relatedPosts.length > 0 && (
          <section className="related-posts-section">
            <h2>Related Articles</h2>
            <div className="related-posts-grid">
              {relatedPosts.map((relatedPost) => (
                <div key={relatedPost.id} className="related-post-card">
                  <Link to={`/blog/${relatedPost.id}`}>
                    <div className="related-post-image">
                      <img src={relatedPost.image} alt={relatedPost.title} />
                    </div>
                    <div className="related-post-content">
                      <span className="related-post-category">{relatedPost.category}</span>
                      <h3>{relatedPost.title}</h3>
                      <p>{relatedPost.excerpt.substring(0, 100)}...</p>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="back-to-blog">
          <Button onClick={() => navigate('/blog')}>← Back to Insights</Button>
        </div>
      </article>
    </div>
  )
}

export default SinglePost
