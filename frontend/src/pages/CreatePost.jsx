import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const CreatePost = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('General');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    try {
      const res = await axios.post('http://localhost:5000/api/posts', { title, content, category });
      navigate(`/post/${res.data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create post. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container page-container animate-fade-in">
      <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '30px' }}>Write a New Story</h2>
        
        {error && <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', padding: '15px', borderRadius: '8px', marginBottom: '20px', border: '1px solid var(--danger)' }}>{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" style={{ fontSize: '1.1rem' }}>Title</label>
            <input 
              type="text" 
              className="form-input" 
              placeholder="Give your story a catchy title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              style={{ fontSize: '1.2rem', padding: '15px' }}
            />
          </div>
          <div className="form-group">
            <label className="form-label" style={{ fontSize: '1.1rem' }}>Category</label>
            <select 
              className="form-input" 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{ fontSize: '1.1rem', padding: '15px', cursor: 'pointer', appearance: 'none' }}
            >
              <option value="General">General</option>
              <option value="Technology">Technology</option>
              <option value="Lifestyle">Lifestyle</option>
              <option value="Programming">Programming</option>
              <option value="News">News</option>
              <option value="Art">Art</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label" style={{ fontSize: '1.1rem' }}>Content</label>
            <textarea 
              className="form-input" 
              placeholder="Tell your story..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              rows="15"
              style={{ resize: 'vertical', fontSize: '1.1rem', padding: '15px', lineHeight: '1.6' }}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '15px', marginTop: '30px' }}>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={isLoading} style={{ minWidth: '150px' }}>
              {isLoading ? 'Publishing...' : 'Publish Post'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePost;
