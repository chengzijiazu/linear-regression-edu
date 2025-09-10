import React, { useState, useEffect } from 'react';
import ProgressBar from './components/ProgressBar';
import Chapter1 from './pages/Chapter1';
import Chapter2 from './pages/Chapter2';
import Chapter3 from './pages/Chapter3';
import Chapter4 from './pages/Chapter4';
import Chapter5 from './pages/Chapter5';
import './styles/index.css';

interface Chapter {
  name: string;
  completed: boolean;
  active: boolean;
}

const App: React.FC = () => {
  const [currentChapter, setCurrentChapter] = useState(0);
  const [chapters, setChapters] = useState<Chapter[]>([
    { name: '认识线性关系', completed: false, active: true },
    { name: '理解线性回归', completed: false, active: false },
    { name: '动手实践', completed: false, active: false },
    { name: '深入理解', completed: false, active: false },
    { name: '实际应用', completed: false, active: false },
  ]);
  
  // 滚动隐藏header的状态
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const progress = (chapters.filter(c => c.completed).length / chapters.length) * 100;

  const handleChapterComplete = (chapterIndex: number) => {
    setChapters(prev => prev.map((chapter, index) => {
      if (index === chapterIndex) {
        return { ...chapter, completed: true, active: false };
      }
      if (index === chapterIndex + 1) {
        return { ...chapter, active: true };
      }
      return chapter;
    }));

    // Move to next chapter if available
    if (chapterIndex + 1 < chapters.length) {
      setCurrentChapter(chapterIndex + 1);
    }
  };

  const handleChapterNavigation = (chapterIndex: number) => {
    // Only allow navigation to completed chapters or the current active chapter
    const targetChapter = chapters[chapterIndex];
    if (targetChapter.completed || targetChapter.active) {
      setCurrentChapter(chapterIndex);
    }
  };

  // 滚动监听逻辑
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // 向下滚动超过100px时隐藏header
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsHeaderVisible(false);
      } 
      // 只有滚动到最顶部时才显示header
      else if (currentScrollY <= 10) {
        setIsHeaderVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    // 节流函数，避免过于频繁的更新
    let ticking = false;
    const throttledHandleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', throttledHandleScroll);
    
    return () => {
      window.removeEventListener('scroll', throttledHandleScroll);
    };
  }, [lastScrollY]);

  const renderChapter = () => {
    switch (currentChapter) {
      case 0:
        return <Chapter1 onComplete={() => handleChapterComplete(0)} />;
      case 1:
        return <Chapter2 onComplete={() => handleChapterComplete(1)} />;
      case 2:
        return <Chapter3 onComplete={() => handleChapterComplete(2)} />;
      case 3:
        return <Chapter4 onComplete={() => handleChapterComplete(3)} />;
      case 4:
        return <Chapter5 onComplete={() => handleChapterComplete(4)} />;
      default:
        return <Chapter1 onComplete={() => handleChapterComplete(0)} />;
    }
  };

  return (
    <div className="App">
      <header style={{ 
        background: 'var(--color-bg-primary)', 
        borderBottom: '1px solid var(--color-bg-tertiary)',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        backdropFilter: 'blur(10px)',
        transform: isHeaderVisible ? 'translateY(0)' : 'translateY(-100%)',
        transition: 'transform 0.3s ease-in-out'
      }}>
        <div className="container">
          <h1 className="title-large text-center mb-md">线性回归学习中心</h1>
          <p className="text-center caption mb-lg">通过互动体验，轻松掌握线性回归概念</p>
          <ProgressBar progress={progress} chapters={chapters} onChapterClick={handleChapterNavigation} />
        </div>
      </header>

      <main style={{ paddingTop: '140px' }}>
        {renderChapter()}
      </main>

      <footer style={{ 
        marginTop: 'var(--spacing-xxl)', 
        padding: 'var(--spacing-lg)', 
        textAlign: 'center',
        borderTop: '1px solid var(--color-bg-tertiary)'
      }}>
        <p className="caption">© 2024 线性回归教学网站 | 为初中生量身定制的数学学习平台</p>
      </footer>
    </div>
  );
};

export default App;