import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/posts/${id}`);
        setPost(res.data);
      } catch (err) {
        setError('Post not found');
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);

  const executeDelete = async () => {
    try {
      await axios.delete(`http://localhost:5000/api/posts/${id}`);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Error deleting post');
    }
  };

  if (loading) return <div className="container page-container"><p>Loading...</p></div>;
  if (error) return <div className="container page-container"><p style={{ color: 'var(--danger)' }}>{error}</p><Link to="/" className="btn btn-secondary" style={{ marginTop: '20px' }}>Back Home</Link></div>;
  if (!post) return null;

  const isAuthor = user && post.author && user._id === post.author._id;

  return (
    <div className="container page-container animate-fade-in">
      <div className="card" style={{ padding: '40px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
          <h1 className="text-gradient" style={{ fontSize: '3rem', lineHeight: '1.2' }}>{post.title}</h1>
          {isAuthor && !confirmDelete && (
            <button onClick={() => setConfirmDelete(true)} className="btn btn-danger" style={{ padding: '8px 16px' }}>
              Delete Post
            </button>
          )}
          {isAuthor && confirmDelete && (
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <span style={{ fontSize: '0.9rem', color: 'var(--danger)' }}>Are you sure?</span>
              <button onClick={executeDelete} className="btn btn-danger" style={{ padding: '6px 12px', fontSize: '0.9rem' }}>Yes, Delete</button>
              <button onClick={() => setConfirmDelete(false)} className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.9rem' }}>Cancel</button>
            </div>
          )}
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '40px', paddingBottom: '20px', borderBottom: '1px solid var(--border-color)' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '1.2rem' }}>
            {post.author?.username?.charAt(0).toUpperCase()}
          </div>
          <div style={{ flexGrow: 1 }}>
            <div style={{ fontWeight: '500', color: 'var(--text-main)' }}>{post.author?.username}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{new Date(post.createdAt).toLocaleDateString()}</div>
          </div>
          <span style={{ fontSize: '0.85rem', fontWeight: 'bold', padding: '6px 12px', borderRadius: '20px', background: 'rgba(59, 130, 246, 0.1)', color: 'var(--primary)', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
            {post.category || 'General'}
          </span>
        </div>
        
        <div style={{ fontSize: '1.15rem', lineHeight: '1.8', color: 'var(--text-main)', whiteSpace: 'pre-wrap' }}>
          {post.content}
        </div>
        
        <div style={{ marginTop: '50px' }}>
          <Link to="/" className="btn btn-secondary">← Back to Articles</Link>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;
