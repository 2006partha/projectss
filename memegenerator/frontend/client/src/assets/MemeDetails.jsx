import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './memeDetails.css';

const MemeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [meme, setMeme] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const fetchMemeAndComments = async () => {
    const token = localStorage.getItem('token');
    try {
      // Fetch Meme details
      const responseMeme = await fetch(`/api/memes/getallmeme/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (!responseMeme.ok) {
        throw new Error('Failed to fetch meme details');
      }
      const dataMeme = await responseMeme.json();
      setMeme(dataMeme);

      // Fetch Comments
      const responseComments = await fetch(`/api/action/getcomment/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (responseComments.ok) {
        try {
           const dataComments = await responseComments.json();
          // The backend might return an array directly or {comments: []}
          if (Array.isArray(dataComments)) {
            setComments(dataComments);
          } else if (dataComments.comments) {
            setComments(dataComments.comments);
          } else {
             setComments([]);
          }
        } catch (e) {
          console.error("Error parsing comments JSON", e);
          setComments([]);
        }
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMemeAndComments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`/api/action/comment/${id}`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}` 
        },
        body: JSON.stringify({ text: newComment })
      });

      if (response.ok) {
        setNewComment('');
        fetchMemeAndComments(); // re-fetch comments
      }
    } catch (err) {
      console.error('Failed to add comment', err);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this meme?')) return;
    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`/api/memes/delete/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (response.ok) {
        navigate('/dashboard');
      } else {
        alert('Failed to delete meme');
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="loader">Loading meme details...</div>;
  if (error) return <div className="message error empty-state">{error}</div>;
  if (!meme) return <div className="empty-state">Meme not found</div>;

  const isCreatorOrAdmin = user && (meme.createdBy?._id === user.userId || user.role === 'admin');

  return (
    <div className="meme-details-container">
      <button className="btn-secondary back-btn" onClick={() => navigate('/dashboard')}>
        &larr; Back to Feed
      </button>

      <div className="meme-details-card glass">
        <div className="meme-header">
          <div className="author-info">
            <div className="author-avatar large">
              {meme.createdBy?.username ? meme.createdBy.username.charAt(0).toUpperCase() : 'A'}
            </div>
            <div className="author-text">
              <h4>{meme.createdBy?.username || 'Anonymous'}</h4>
              <span className="post-date">{new Date(meme.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
          
          {isCreatorOrAdmin && (
            <div className="action-buttons">
              <button 
                onClick={() => navigate(`/edit-meme/${id}`)} 
                className="btn-edit"
              >
                Edit
              </button>
              <button 
                onClick={handleDelete} 
                className="btn-delete"
              >
                Delete
              </button>
            </div>
          )}
        </div>

        <h1 className="meme-title-large">{meme.title}</h1>
        {meme.description && <p className="meme-description">{meme.description}</p>}

        <div className="meme-media-gallery">
          {meme.media && meme.media.map((item, idx) => (
            <img key={idx} src={item.url} alt={`Meme upload ${idx}`} className="meme-detail-img" />
          ))}
        </div>
      </div>

      {/* Comments Section */}
      <div className="comments-section glass">
        <h3>Comments ({comments.length})</h3>
        
        <form onSubmit={handleAddComment} className="comment-form">
          <input 
            type="text" 
            placeholder="Add a funny comment..." 
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="comment-input"
          />
          <button type="submit" className="btn-primary" disabled={!newComment.trim()}>Post</button>
        </form>

        <div className="comments-list">
          {comments.map((comment) => (
            <div key={comment._id} className="comment-item">
              <div className="comment-avatar">
                {comment.userId?.username ? comment.userId.username.charAt(0).toUpperCase() : 'U'}
              </div>
              <div className="comment-content">
                <span className="comment-author">{comment.userId?.username || 'User'}</span>
                <p className="comment-text">{comment.text}</p>
              </div>
            </div>
          ))}
          {comments.length === 0 && (
            <p className="no-comments">No comments yet. Be the first!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MemeDetails;
