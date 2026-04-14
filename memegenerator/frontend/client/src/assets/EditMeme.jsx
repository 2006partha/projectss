import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './memeForm.css';

const EditMeme = () => {
  const { id } = useParams();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMeme = async () => {
      const token = localStorage.getItem('token');
      try {
        const response = await fetch(`/api/memes/getallmeme/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (response.ok) {
          const data = await response.json();
          setTitle(data.title);
          setDescription(data.description || '');
        } else {
          setError('Failed to fetch meme data.');
        }
      } catch (err) {
        setError('Network error.');
      } finally {
        setInitialLoading(false);
      }
    };
    fetchMeme();
  }, [id]);

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files).slice(0, 5);
    setFiles(selectedFiles);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const token = localStorage.getItem('token');
    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    
    if (files.length > 0) {
      files.forEach((file) => {
        formData.append('media', file);
      });
    }

    try {
      const response = await fetch(`/api/memes/edit/${id}`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: formData
      });

      if (response.ok) {
        navigate(`/meme/${id}`);
      } else {
        const data = await response.json();
        setError(data.message || 'Failed to edit meme.');
      }
    } catch (err) {
      setError('Network error uploading edits.');
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) return <div className="loader">Loading...</div>;

  return (
    <div className="form-container">
      <div className="form-card glass">
        <h2 className="gradient-text">Edit Meme</h2>
        <p className="form-subtitle">Make your meme even better</p>
        
        {error && <p className="message error">{error}</p>}
        
        <form onSubmit={handleSubmit} className="custom-form" encType="multipart/form-data">
          <div className="form-group">
            <label>Title <span className="required">*</span></label>
            <input 
              type="text" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
              required 
            />
          </div>
          
          <div className="form-group">
            <label>Description</label>
            <textarea 
              value={description} 
              onChange={(e) => setDescription(e.target.value)} 
              rows={4}
            />
          </div>
          
          <div className="form-group file-upload-group">
            <label>Replace Media (Optional, Up to 5 files)</label>
            <div className="file-input-wrapper">
              <input 
                type="file" 
                id="file-upload"
                onChange={handleFileChange} 
                accept="image/*,video/*" 
                multiple 
              />
              <div className="file-preview-text">
                {files.length > 0 ? `${files.length} new file(s) selected` : 'Choose new files to override existing media'}
              </div>
            </div>
          </div>
          
          <div className="button-group">
            <button type="button" className="btn-secondary" onClick={() => navigate(-1)}>Cancel</button>
            <button type="submit" className="btn-primary form-submit" disabled={loading}>
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditMeme;
