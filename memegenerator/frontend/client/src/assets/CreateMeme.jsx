import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './memeForm.css';

const CreateMeme = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    // Convert FileList to array and limit to 5 files
    const selectedFiles = Array.from(e.target.files).slice(0, 5);
    setFiles(selectedFiles);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    
    // Add multiple files to formData with key "media" as expected by backend
    files.forEach((file) => {
      formData.append('media', file);
    });

    try {
      const response = await fetch('/api/memes/create', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`
          // Do not set Content-Type to application/json, fetch sets it automatically for FormData with boundary
        },
        body: formData
      });

      if (response.ok) {
        navigate('/dashboard');
      } else {
        const data = await response.json();
        setError(data.message || 'Failed to create meme.');
      }
    } catch (err) {
      setError('Network error uploading meme.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-card glass">
        <h2 className="gradient-text">Create a Masterpiece</h2>
        <p className="form-subtitle">Share your sense of humor with the world</p>
        
        {error && <p className="message error">{error}</p>}
        
        <form onSubmit={handleSubmit} className="custom-form" encType="multipart/form-data">
          <div className="form-group">
            <label>Title <span className="required">*</span></label>
            <input 
              type="text" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
              placeholder="Give your meme a catchy title"
              required 
            />
          </div>
          
          <div className="form-group">
            <label>Description</label>
            <textarea 
              value={description} 
              onChange={(e) => setDescription(e.target.value)} 
              placeholder="Tell us the story behind it (optional)"
              rows={4}
            />
          </div>
          
          <div className="form-group file-upload-group">
            <label>Upload Media (Up to 5 files) <span className="required">*</span></label>
            <div className="file-input-wrapper">
              <input 
                type="file" 
                id="file-upload"
                onChange={handleFileChange} 
                accept="image/*,video/*" 
                multiple 
                required 
              />
              <div className="file-preview-text">
                {files.length > 0 ? `${files.length} file(s) selected` : 'Drag and drop or click to choose files'}
              </div>
            </div>
          </div>
          
          <button type="submit" className="btn-primary form-submit" disabled={loading}>
            {loading ? 'Uploading...' : 'Publish Meme'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateMeme;
