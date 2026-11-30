import { Link } from 'react-router-dom'
import { formatDate } from '../../utils/formatDate'
import './BlogCard.css'

function BlogCard({ post }) {
  return (
    <article className="blog-card">
      <Link to={`/blog/${post.id}`}>
        <div className="blog-image">
          <img src={post.image || '/images/blog/default.jpg'} alt={post.title} />
          <span className="blog-category">{post.category}</span>
        </div>
        <div className="blog-content">
          <div className="blog-meta">
            <span className="blog-date">{formatDate(post.date)}</span>
            <span className="blog-author">By {post.author}</span>
          </div>
          <h3>{post.title}</h3>
          <p>{post.excerpt}</p>
          <span className="read-more">Read More →</span>
        </div>
      </Link>
    </article>
  )
}

export default BlogCard
