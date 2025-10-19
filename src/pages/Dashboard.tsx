import React, { useState, useEffect } from 'react';
import GraceCard from '../components/GraceCard';
import GraceForm from '../components/GraceForm';
import { graceApi } from '../api/grace';
import { Grace, GraceFormData } from '../types';

const Dashboard: React.FC = () => {
  const [graces, setGraces] = useState<Grace[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [allTags, setAllTags] = useState<string[]>([]);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  

  const loadGraces = async () => {
    setLoading(true);
    try {
      let data: Grace[];
      if (searchTerm || selectedTags.length > 0) {
        data = await graceApi.searchGraces(searchTerm, selectedTags);
      } else {
        data = await graceApi.getAllGraces();
      }
      
      // Validate that the data is in the expected format
      if (Array.isArray(data)) {
        setGraces(data);
      } else if (data && typeof data === 'object' && 'data' in data) {
        // Handle case where response is wrapped in a "data" property
        const dataArray = data;
        setGraces(Array.isArray(dataArray) ? dataArray : []);
      } else {
        console.error('Unexpected API response format:', data);
        setGraces([]);
        setError('Received unexpected data format from API');
      }
    } catch (err) {
      console.error('Failed to load links:', err);
      setError('Failed to load links. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const loadTags = async () => {
    try {
      const tags = await graceApi.getAllTags();
      if (Array.isArray(tags)) {
        setAllTags(tags);
      } else {
        console.error('Unexpected tags response format:', tags);
        setAllTags([]);
      }
    } catch (err) {
      console.error('Failed to load tags:', err);
    }
  };

  useEffect(() => {
    loadGraces();
    loadTags();
  }, [searchTerm, selectedTags]);

  const handleCreateGrace = async (formData: Omit<GraceFormData, 'player'>) => {
    try {
      await graceApi.createGrace(formData);
      setShowForm(false);
      loadGraces();
    } catch (err) {
      console.error('Failed to create link:', err);
      alert('Failed to save link. Please try again.');
    }
  };

  const handleDeleteGrace = async (id: number) => {
    if (isDeleting) return; // Prevent multiple delete operations at once
    
    if (typeof id !== 'number' || isNaN(id)) {
      console.error('Invalid ID for deletion:', id);
      alert('Cannot delete this link: Invalid ID');
      return;
    }
    
    if (window.confirm('Are you sure you want to delete this link?')) {
      setIsDeleting(true);
      try {
        const result = await graceApi.deleteGrace(id);
        if (result) {
          // Successfully deleted, update the UI
          setGraces(prevGraces => prevGraces.filter(grace => grace.id !== id));
        }
      } catch (err) {
        console.error('Failed to delete link:', err);
        alert('Failed to delete link. Please try again.');
      } finally {
        setIsDeleting(false);
      }
    }
  };

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  return (
    <div>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '1rem'
      }}>
        <h2>My Links</h2>
        <button 
          onClick={() => setShowForm(!showForm)} 
          style={{ 
            padding: '0.5rem 1rem', 
            backgroundColor: showForm ? '#666666' : '#09244b', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px', 
            cursor: 'pointer'
          }}
        >
          {showForm ? 'Cancel' : 'Add New Link'}
        </button>
      </div>

      {showForm && (
        <div style={{ marginBottom: '2rem' }}>
          <h3>Add New Link</h3>
          <GraceForm onSubmit={handleCreateGrace} />
        </div>
      )}

      <div style={{ marginBottom: '1.5rem' }}>
        <div style={{ 
          display: 'flex', 
          gap: '1rem', 
          marginBottom: '1rem' 
        }}>
          <input
            type="text"
            placeholder="Search links..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ 
              padding: '0.5rem', 
              flexGrow: 1, 
              borderRadius: '4px', 
              border: '1px solid #ddd'
            }}
          />
        </div>

        {allTags.length > 0 && (
          <div>
            <p style={{ margin: '0.5rem 0', fontSize: '0.9rem' }}>Filter by tags:</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {allTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  style={{ 
                    padding: '0.25rem 0.5rem', 
                    backgroundColor: selectedTags.includes(tag) ? '#0066cc' : '#f0f0f0', 
                    color: selectedTags.includes(tag) ? 'white' : 'black', 
                    border: 'none', 
                    borderRadius: '4px', 
                    cursor: 'pointer',
                    fontSize: '0.85rem'
                  }}
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {loading ? (
        <p>Loading links...</p>
      ) : error ? (
        <div style={{ color: 'red' }}>{error}</div>
      ) : graces.length === 0 ? (
        <p>No links found. Add your first link using the button above.</p>
      ) : (
        <div>
          {graces.map(grace => (
            <GraceCard 
              key={grace.id} 
              grace={grace} 
              onDelete={handleDeleteGrace} 
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;