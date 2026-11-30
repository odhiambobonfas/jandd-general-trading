import { useState } from 'react'
import PageHeader from '../../components/PageHeader/PageHeader'
import BlogCard from '../../components/BlogCard/BlogCard'
import { blogPosts } from '../../data/blogPosts'
import './Blog.css'

function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const categories = ['All', ...new Set(blogPosts.map((post) => post.category))]

  const filteredPosts = selectedCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory)

  return (
    <div className="blog-page">
      <PageHeader 
        title="INSIGHTS & ARTICLES" 
        subtitle="Trading Insights, Market Updates, and Practical Guidance"
      />

      <section className="section">
        <div className="container">
          <div className="blog-intro">
            <h2>Latest Insights</h2>
            <div className="divider"></div>
            <p>
              Practical articles on imports, procurement, distribution, logistics, commodities, 
              and the trends shaping trade across South Sudan and East Africa.
            </p>
          </div>

          <div className="blog-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="blog-grid">
            {filteredPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="no-posts">
              <p>No articles found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Blog
