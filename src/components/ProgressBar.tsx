import React from 'react';
import { motion } from 'framer-motion';

interface ProgressBarProps {
  progress: number; // 0-100
  chapters: Array<{
    name: string;
    completed: boolean;
    active: boolean;
  }>;
  onChapterClick?: (chapterIndex: number) => void;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress, chapters, onChapterClick }) => {
  return (
    <div className="progress-container" style={{ marginBottom: 'var(--spacing-xl)' }}>
      <div className="progress-bar">
        <motion.div
          className="progress-fill"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>
      
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        marginTop: 'var(--spacing-sm)',
        flexWrap: 'wrap',
        gap: 'var(--spacing-sm)'
      }}>
        {chapters.map((chapter, index) => {
          const isClickable = (chapter.completed || chapter.active) && onChapterClick;
          return (
            <div
              key={index}
              onClick={() => isClickable && onChapterClick(index)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--spacing-sm)',
                fontSize: 'var(--font-size-caption)',
                color: chapter.completed 
                  ? 'var(--color-success)' 
                  : chapter.active 
                    ? 'var(--color-accent)' 
                    : 'var(--color-text-primary)',
                opacity: chapter.completed || chapter.active ? 1 : 0.6,
                cursor: isClickable ? 'pointer' : 'default',
                padding: 'var(--spacing-xs)',
                borderRadius: 'var(--spacing-xs)',
                transition: 'background-color 0.2s ease'
              }}
              onMouseEnter={(e) => {
                if (isClickable) {
                  e.currentTarget.style.backgroundColor = 'var(--color-bg-secondary)';
                }
              }}
              onMouseLeave={(e) => {
                if (isClickable) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }}
            >
              <div 
                className={`badge ${
                  chapter.completed 
                    ? 'badge-success' 
                    : chapter.active 
                      ? 'badge-progress' 
                      : 'badge-pending'
                }`}
                style={{ width: '20px', height: '20px', fontSize: '10px' }}
              >
                {chapter.completed ? '✓' : index + 1}
              </div>
              <span>{chapter.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressBar;