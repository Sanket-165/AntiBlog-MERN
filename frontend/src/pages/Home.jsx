import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'General', 'Technology', 'Lifestyle', 'Programming', 'News', 'Art'];

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const url = activeCategory === 'All' 
          ? 'http://localhost:5000/api/posts' 
          : `http://localhost:5000/api/posts?category=${activeCategory}`;
        const res = await axios.get(url);
        setPosts(res.data);
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, [activeCategory]);

  if (loading) return <div className="container page-container"><p>Loading posts...</p></div>;

  return (
    <div className="container page-container animate-fade-in">
      <h1 className="text-gradient" style={{ fontSize: '3rem', marginBottom: '40px', textAlign: 'center' }}>
        Discover Amazing Stories
      </h1>
      
      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '30px' }}>
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`btn ${activeCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
            style={{ borderRadius: '20px', padding: '8px 16px', fontSize: '0.9rem' }}
          >
            {cat}
          </button>
        ))}
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px' }}>
        {posts.length === 0 ? (
          <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--text-muted)' }}>No posts yet. Be the first to write!</p>
        ) : (
          posts.map(post => (
            <div key={post._id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
              <h2 style={{ fontSize: '1.4rem', marginBottom: '10px' }}>
                <Link to={`/post/${post._id}`} style={{ color: 'var(--text-main)' }}>
                  {post.title}
                </Link>
              </h2>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  By <span style={{ color: 'var(--primary)' }}>{post.author?.username}</span> • {new Date(post.createdAt).toLocaleDateString()}
                </div>
                <span style={{ fontSize: '0.75rem', fontWeight: 'bold', padding: '4px 8px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.1)', color: 'var(--primary)' }}>
                  {post.category || 'General'}
                </span>
              </div>
              <p style={{ color: 'var(--text-muted)', marginBottom: '20px', flexGrow: 1 }}>
                {post.content.length > 120 ? `${post.content.substring(0, 120)}...` : post.content}
              </p>
              <Link to={`/post/${post._id}`} className="btn btn-secondary" style={{ alignSelf: 'flex-start', marginTop: 'auto' }}>
                Read More
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Home;
