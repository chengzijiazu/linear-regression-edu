import React, { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  title: string;
  description?: string;
  children: ReactNode;
  onClick?: () => void;
  isCompleted?: boolean;
  isActive?: boolean;
  className?: string;
}

const Card: React.FC<CardProps> = ({
  title,
  description,
  children,
  onClick,
  isCompleted = false,
  isActive = false,
  className = ''
}) => {
  return (
    <motion.div
      className={`card ${className} ${isActive ? 'card-active' : ''}`}
      whileHover={{ 
        y: -2,
        boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
        transition: { duration: 0.3 }
      }}
      onClick={onClick}
      style={{
        border: isActive ? '2px solid var(--color-accent)' : 'none',
        opacity: isCompleted ? 0.8 : 1
      }}
    >
      <div className="card-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h3 className="card-title">{title}</h3>
            {description && <p className="card-description">{description}</p>}
          </div>
          {isCompleted && (
            <div className="badge badge-success">
              ✓
            </div>
          )}
        </div>
      </div>
      <div className="card-content">
        {children}
      </div>
    </motion.div>
  );
};

export default Card;