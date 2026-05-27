import React, { useState } from 'react';
import '../styles/Blogs.css';

const Blogs = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const blogs = [
    {
      id: 1,
      title: 'Remote Work: A Complete Guide',
      category: 'Work Culture',
      author: 'By Alex Johnson',
      image: '💻',
      daysAgo: '15d',
      views: 12,
    },
    {
      id: 2,
      title: 'Top Companies Hiring in 2026',
      category: 'Career Guidance',
      author: 'By Shine Editorial Team',
      image: '🏢',
      daysAgo: '20d',
      views: 5,
    },
    {
      id: 3,
      title: 'Top Companies Hiring in 2026',
      category: 'Career Guidance',
      author: 'By Shine Editorial Team',
      image: '🏢',
      daysAgo: '20d',
      views: 5,
    },
    {
      id: 4,
      title: 'Remote Work: A Complete Guide',
      category: 'Work Culture',
      author: 'By Alex Johnson',
      image: '💻',
      daysAgo: '15d',
      views: 12,
    },
  ];

  const itemsPerView = 2;
  const totalSlides = Math.ceil(blogs.length / itemsPerView);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  const startIndex = currentIndex * itemsPerView;
  const visibleBlogs = blogs.slice(startIndex, startIndex + itemsPerView);

  return (
    <div className="blogs-container">
      <div className="blogs-content">
        <div className="blogs-header">
          <h2 className="blogs-title">Trending Blogs</h2>
          <div className="blogs-nav">
            <button className="nav-btn" onClick={goToPrevious}>
              &#10094;
            </button>
            <button className="nav-btn" onClick={goToNext}>
              &#10095;
            </button>
          </div>
        </div>

        <div className="blogs-grid">
          {visibleBlogs.map((blog) => (
            <div key={blog.id} className="blog-card">
              <div className="blog-content">
                <h3 className="blog-title">{blog.title}</h3>
                <p className="blog-category">{blog.category}</p>
                <p className="blog-author">{blog.author}</p>
                <div className="blog-meta">
                  <span className="blog-time">⏱️ {blog.daysAgo} Ago</span>
                  <span className="blog-views">👁️ {blog.views}</span>
                </div>
                <button className="read-btn">Read Now</button>
              </div>
              <div className="blog-image">{blog.image}</div>
            </div>
          ))}
        </div>

        <div className="view-all-container">
          <a href="#" className="view-all-link">
            View All
          </a>
        </div>
      </div>
    </div>
  );
};

export default Blogs;
