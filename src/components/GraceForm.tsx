import React, { useState, useEffect } from 'react';
import TagsInput from './TagsInput';
import { Grace, GraceFormData} from '../types';

interface GraceFormProps {
  grace?: Grace;
  onSubmit: (formData: Omit<GraceFormData, 'player'>) => void;
  isLoading?: boolean;
}

const GraceForm: React.FC<GraceFormProps> = ({ grace, onSubmit, isLoading = false }) => {
  const [formData, setFormData] = useState<Omit<GraceFormData, 'player'>>({
    title: '',
    link: '',
    description: '',
    tags: []
  });

  useEffect(() => {
    if (grace) {
      setFormData({
        title: grace.title || '',
        link: grace.link || '',
        description: grace.description || '',
        tags: grace.tags || []
      });
    }
  }, [grace]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleTagsChange = (newTags: string[]) => {
    setFormData(prevData => ({
      ...prevData,
      tags: newTags
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor="title" style={{ display: 'block', marginBottom: '0.5rem' }}>
          Title
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          style={{ 
            width: '100%', 
            padding: '0.5rem', 
            boxSizing: 'border-box' 
          }}
        />
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor="link" style={{ display: 'block', marginBottom: '0.5rem' }}>
          Link *
        </label>
        <input
          type="url"
          id="link"
          name="link"
          value={formData.link}
          onChange={handleChange}
          required
          style={{ 
            width: '100%', 
            padding: '0.5rem', 
            boxSizing: 'border-box' 
          }}
          disabled={!!grace} // Disable link field when editing (grace exists)
        />
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor="description" style={{ display: 'block', marginBottom: '0.5rem' }}>
          Description
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={3}
          style={{ 
            width: '100%', 
            padding: '0.5rem', 
            boxSizing: 'border-box' 
          }}
        />
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Tags
        </label>
        <TagsInput 
          selectedTags={formData.tags} 
          onChange={handleTagsChange}
          graceId={grace?.id} // Pass the grace ID if it exists
        />
      </div>

      <button 
        type="submit" 
        disabled={isLoading}
        style={{ 
          padding: '0.5rem 1rem', 
          backgroundColor: '#09244b', 
          color: 'white', 
          border: 'none', 
          borderRadius: '4px', 
          cursor: isLoading ? 'not-allowed' : 'pointer',
          opacity: isLoading ? 0.7 : 1
        }}
      >
        {isLoading ? 'Saving...' : (grace ? 'Update' : 'Save')}
      </button>
    </form>
  );
};

export default GraceForm;