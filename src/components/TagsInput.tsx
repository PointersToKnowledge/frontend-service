import React, { useState, useEffect } from 'react';
import { graceApi } from '../api/grace';

interface TagsInputProps {
  selectedTags: string[];
  onChange: (tags: string[]) => void;
  graceId?: number;  
}

const TagsInput: React.FC<TagsInputProps> = ({ selectedTags = [], onChange, graceId }) => {
  const [tags, setTags] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isRemovingTag, setIsRemovingTag] = useState(false);

  useEffect(() => {
    const fetchTags = async () => {
      try {
        const fetchedTags = await graceApi.getAllTags();
        setTags(fetchedTags);
      } catch (error) {
        console.error('Error fetching tags:', error);
      }
    };

    fetchTags();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && inputValue.trim() !== '') {
      e.preventDefault();
      const newTag = inputValue.trim().toLowerCase();
      
      if (!selectedTags.includes(newTag)) {
        const updatedTags = [...selectedTags, newTag];
        onChange(updatedTags);
      }
      
      setInputValue('');
    }
  };

  const removeTag = async (tagToRemove: string) => {
    // Prevent multiple removals at once
    if (isRemovingTag) return;
    
    // If we have a graceId, this is an existing grace - call the API
    if (graceId !== undefined) {
      setIsRemovingTag(true);
      try {
        console.log(`Removing tag "${tagToRemove}" from grace ${graceId}`);
        const success = await graceApi.removeTag(graceId, tagToRemove);
        
        if (success) {
          // Update the UI after successful API call
          const updatedTags = selectedTags.filter(tag => tag !== tagToRemove);
          onChange(updatedTags);
        }
      } catch (error) {
        console.error(`Error removing tag "${tagToRemove}":`, error);
        alert(`Failed to remove tag "${tagToRemove}". Please try again.`);
      } finally {
        setIsRemovingTag(false);
      }
    } else {
      // This is a new grace being created, just update the UI
      const updatedTags = selectedTags.filter(tag => tag !== tagToRemove);
      onChange(updatedTags);
    }
  };

  const addExistingTag = (tag: string) => {
    if (!selectedTags.includes(tag)) {
      const updatedTags = [...selectedTags, tag];
      onChange(updatedTags);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '0.5rem' }}>
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder="Add tags (press Enter)"
          style={{ 
            padding: '0.5rem', 
            width: '100%', 
            boxSizing: 'border-box',
            marginBottom: '0.5rem'
          }}
        />
      </div>
      
      {selectedTags.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
          {selectedTags.map(tag => (
            <span 
              key={tag} 
              style={{ 
                backgroundColor: '#f0f0f0', 
                padding: '0.25rem 0.5rem', 
                borderRadius: '4px', 
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem'
              }}
            >
              #{tag}
              <button 
                onClick={() => removeTag(tag)} 
                disabled={isRemovingTag}
                style={{ 
                  border: 'none', 
                  background: 'none', 
                  cursor: isRemovingTag ? 'not-allowed' : 'pointer', 
                  padding: '0',
                  fontSize: '0.85rem',
                  color: '#666',
                  opacity: isRemovingTag ? 0.5 : 1
                }}
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}
      
      {tags.length > 0 && (
        <div>
          <p style={{ fontSize: '0.85rem', margin: '0.5rem 0' }}>Existing tags:</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {tags
              .filter(tag => !selectedTags.includes(tag))
              .map(tag => (
                <button 
                  key={tag} 
                  onClick={() => addExistingTag(tag)} 
                  style={{ 
                    border: 'none', 
                    background: '#f0f0f0', 
                    padding: '0.25rem 0.5rem', 
                    borderRadius: '4px', 
                    fontSize: '0.85rem',
                    cursor: 'pointer'
                  }}
                >
                  #{tag}
                </button>
              ))
            }
          </div>
        </div>
      )}
    </div>
  );
};

export default TagsInput;