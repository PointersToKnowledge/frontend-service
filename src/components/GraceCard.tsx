import React from 'react';
import { Link } from 'react-router-dom';
import { Grace } from '../types';

interface GraceCardProps {
  grace: Grace;
  onDelete: (id: number) => void;
}

const GraceCard: React.FC<GraceCardProps> = ({ grace, onDelete }) => {
  const handleDelete = () => {
    if (typeof grace.id !== 'number' || isNaN(grace.id)) {
      console.error('Invalid grace ID for deletion:', grace.id);
      alert('Cannot delete this link: Invalid ID');
      return;
    }
    
    onDelete(grace.id);
  };

  return (
    <div style={{ 
      border: '1px solid #ddd', 
      borderRadius: '4px', 
      padding: '1rem', 
      marginBottom: '1rem',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <h3 style={{ marginTop: 0 }}>
          <a href={grace.link} target="_blank" rel="noopener noreferrer">
            {grace.title || grace.link}
          </a>
        </h3>
        <div>
          <Link 
            to={`/grace/${grace.id}`} 
            style={{ 
              marginRight: '0.5rem', 
              textDecoration: 'none', 
              color: '#0066cc' 
            }}
          >
            Edit
          </Link>
          <button 
            onClick={handleDelete} 
            style={{ 
              border: 'none', 
              background: 'none', 
              color: '#cc0000', 
              cursor: 'pointer' 
            }}
          >
            Delete
          </button>
        </div>
      </div>
      
      {grace.description && (
        <p style={{ marginBottom: '0.5rem' }}>{grace.description}</p>
      )}
      
      {grace.tags && grace.tags.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {grace.tags.map(tag => (
            <span 
              key={tag} 
              style={{ 
                backgroundColor: '#f0f0f0', 
                padding: '0.25rem 0.5rem', 
                borderRadius: '4px', 
                fontSize: '0.85rem' 
              }}
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
      
      <div style={{ fontSize: '0.8rem', color: '#666', marginTop: '0.5rem' }}>
        {grace.created && <span>Created: {new Date(grace.created).toLocaleDateString()}</span>}
        {grace.last_modified && (
          <span style={{ marginLeft: '1rem' }}>
            Modified: {new Date(grace.last_modified).toLocaleDateString()
          }</span>
        )}
        <span style={{ marginLeft: '1rem' }}>ID: {grace.id}</span>
      </div>
    </div>
  );
};

export default GraceCard;