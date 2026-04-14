import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import './dashboard.css';

const Dashboard = () => {
  const [memes, setMemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) setCurrentUser(JSON.parse(user));
  }, []);

  useEffect(() => {
    const fetchMemes = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const response = await fetch("/api/memes/getallmeme", {
          headers: { Authorization: `Bearer ${token}` },
        });
        
        if (response.ok) {
          const data = await response.json();
          setMemes(data);
        } else if (response.status === 401 || response.status === 403) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login");
        } else {
          setError("Failed to fetch memes");
        }
      } catch (err) {
        setError("Network error while fetching memes.");
      } finally {
        setLoading(false);
      }
    };

    fetchMemes();
  }, [navigate]);

  const handleReaction = async (e, memeId) => {
    e.stopPropagation();
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const response = await fetch(`/api/action/${memeId}/reactions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ type: "like" }),
      });
      if (response.ok) {
        const data = await response.json();
        setMemes(memes.map(m => m._id === memeId ? { ...m, reactions: data.reactions } : m));
      }
    } catch (err) {
      console.error("Failed to react", err);
    }
  };

  if (loading) return <div className="loader">Loading amazing memes...</div>;

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1 className="gradient-text">Explore Memes</h1>
        <p>Discover the latest and greatest memes from the community</p>
      </div>

      {error && <p className="message error">{error}</p>}

      <div className="meme-grid">
        {memes.length === 0 && !error ? (
          <div className="empty-state glass">
            <h3>No Memes Found 😢</h3>
            <p>Be the first one to create a masterpiece!</p>
            <button className="btn-primary" onClick={() => navigate('/create-meme')}>
              Create a Meme
            </button>
          </div>
        ) : (
          memes.map((meme) => {
            const hasReacted = meme.reactions?.some(r => 
              (r.user?._id || r.user) === currentUser?.userId
            );
            return (
            <div 
              key={meme._id} 
              className="meme-card glass"
              onClick={() => navigate(`/meme/${meme._id}`)}
            >
              <div className="meme-image-container">
                {meme.media && meme.media.length > 0 ? (
                  <img 
                    src={meme.media[0].url} 
                    alt={meme.title} 
                    className="meme-image"
                    loading="lazy"
                  />
                ) : (
                  <div className="meme-image" style={{display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#1e293b'}}>
                    No Image available
                  </div>
                )}
              </div>
              <div className="meme-content">
                <h3 className="meme-title">{meme.title}</h3>
                
                <div className="meme-actions-dash">
                  <button 
                    className={`reaction-btn-dash ${hasReacted ? 'liked' : ''}`}
                    onClick={(e) => handleReaction(e, meme._id)}
                  >
                    {hasReacted ? '❤️' : '🤍'} {meme.reactions?.length || 0}
                  </button>
                </div>

                <div className="meme-meta">
                  <div className="meme-author">
                    <div className="author-avatar">
                      {meme.createdBy?.username ? meme.createdBy.username.charAt(0).toUpperCase() : 'A'}
                    </div>
                    <span>{meme.createdBy?.username || 'Anonymous'}</span>
                  </div>
                  <button className="view-btn">View Details</button>
                </div>
              </div>
            </div>
          )})
        )}
      </div>
    </div>
  );
};

export default Dashboard;

