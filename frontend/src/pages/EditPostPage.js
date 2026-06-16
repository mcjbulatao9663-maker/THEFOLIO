// frontend/src/pages/EditPostPage.js
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';

const EditPostPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [image, setImage] = useState(null);
  const [currentImage, setCurrentImage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const { data } = await API.get(`/posts/${id}`);
        setTitle(data.title);
        setBody(data.body);
        setCurrentImage(data.image || '');
      } catch (err) {
        setError('Post not found.');
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    setError('');
    const fd = new FormData();
    fd.append('title', title);
    fd.append('body', body);
    if (image) fd.append('image', image);

    try {
      await API.put(`/posts/${id}`, fd);
      navigate(`/posts/${id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update post');
    }
  };

  if (loading) return <p>Loading post...</p>;

  return (
    <div className='edit-post-page'>
      <header>
        <div className="logo">💜 BTS Merch Blog</div>
      </header>

      <h2>Edit Your BTS Merch Post</h2>
      <p className="intro-text">
        Update your BTS merch story, collection highlights, or concert experiences. 
        Keep your fellow ARMYs in the loop with the latest details!
      </p>

      {error && <p className='error-msg'>{error}</p>}

      {currentImage && (
        <div className='current-image'>
          <p>Current cover image:</p>
          <img 
            src={`http://localhost:5000/uploads/${currentImage}`}
            alt='Current cover' 
          />
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <input 
          value={title} 
          onChange={e => setTitle(e.target.value)}
          placeholder='Post title (e.g., My BTS Merch Haul)' 
          required 
        />

        <textarea 
          value={body} 
          onChange={e => setBody(e.target.value)}
          placeholder='Update your BTS merch post here...' 
          rows={12} 
          required 
        />

        {user?.role === 'admin' && (
          <div>
            <label>Replace Cover Image (Admin only):</label>
            <input 
              type='file' 
              accept='image/*'
              onChange={e => setImage(e.target.files[0])} 
            />
          </div>
        )}

        <button type='submit'>Update BTS Post</button>
      </form>

      <footer>
        <p>Contact: army@example.com | Phone: (000) 000-0000</p>
        <p>© 2026 BTS Merch Blog</p>
      </footer>
    </div>
  );
};

export default EditPostPage;
