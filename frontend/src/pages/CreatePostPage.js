// frontend/src/pages/CreatePostPage.js
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';

const CreatePostPage = () => {
  const [title, setTitle] = useState('');
  const [body, setBody]   = useState('');
  const [image, setImage] = useState(null);
  const [error, setError] = useState('');
  const { user }   = useAuth();
  const navigate   = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    setError('');
    const fd = new FormData();
    fd.append('title', title);
    fd.append('body',  body);
    if (image) fd.append('image', image);

    try {
      const { data } = await API.post('/posts', fd);
      navigate(`/posts/${data._id}`);
    } catch (err) { 
      setError(err.response?.data?.message || 'Failed to publish post'); 
    }
  };

  return (
    <div className='create-post-page'>
      <header>
        <div className="logo">💜 BTS Merch Blog</div>
      </header>

      <h2>Share a New BTS Merch Post</h2>
      <p className="intro-text">
        Write about your latest BTS merch finds, unboxings, concert experiences, or collection updates. 
        Connect with ARMY worldwide by publishing your post here!
      </p>

      {error && <p className='error-msg'>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input 
          value={title} 
          onChange={e => setTitle(e.target.value)}
          placeholder='Post title (e.g., My Army Bomb Experience)' 
          required 
        />

        <textarea 
          value={body} 
          onChange={e => setBody(e.target.value)}
          placeholder='Write your BTS merch story here...' 
          rows={12} 
          required 
        />

        {user?.role === 'admin' && (
          <div>
            <label>Upload Cover Image (Admin only):</label>
            <input 
              type='file' 
              accept='image/*' 
              onChange={e => setImage(e.target.files[0])} 
            />
          </div>
        )}

        <button type='submit'>Publish BTS Post</button>
      </form>

      <footer>
        <p>Contact: army@example.com | Phone: (000) 000-0000</p>
        <p>© 2026 BTS Merch Blog</p>
      </footer>
    </div>
  );
};

export default CreatePostPage;
