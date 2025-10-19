import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import GraceForm from '../components/GraceForm';
import { graceApi } from '../api/grace';
import { Grace, GraceFormData, UpdateGraceFormData } from '../types';

const GraceDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [grace, setGrace] = useState<Grace | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchGrace = async () => {
      if (!id) return;
      
      setLoading(true);
      try {
        const data = await graceApi.getGraceById(id);
        setGrace(data);
        setError(null);
      } catch (err) {
        setError('Failed to load link details. The link may have been deleted.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchGrace();
  }, [id]);

  const handleUpdate = async (formData: Omit<GraceFormData, 'player'>) => {
    if (!id) return;
    
    // Only extract the fields that are allowed to be updated
    const updateData: UpdateGraceFormData = {
      title: formData.title,
      description: formData.description,
      tags: formData.tags
    };
    
    setSaving(true);
    try {
      await graceApi.updateGrace(id, updateData);
      navigate('/');
    } catch (err) {
      console.error('Failed to update link:', err);
      setError('Failed to update link. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h2>Edit Link</h2>
      
      {loading ? (
        <p>Loading link details...</p>
      ) : error ? (
        <div>
          <p style={{ color: 'red' }}>{error}</p>
          <button 
            onClick={() => navigate('/')} 
            style={{ 
              padding: '0.5rem 1rem', 
              backgroundColor: '#0066cc', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px', 
              cursor: 'pointer'
            }}
          >
            Back to Links
          </button>
        </div>
      ) : grace ? (
        <GraceForm 
          grace={grace} 
          onSubmit={handleUpdate} 
          isLoading={saving} 
        />
      ) : null}
    </div>
  );
};

export default GraceDetail;