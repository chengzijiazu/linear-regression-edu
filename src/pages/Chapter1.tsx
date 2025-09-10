import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import InteractiveChart from '../components/InteractiveChart';

interface Chapter1Props {
  onComplete: () => void;
}

const Chapter1: React.FC<Chapter1Props> = ({ onComplete }) => {
  const [completedCards, setCompletedCards] = useState<boolean[]>([false, false, false]);
  const [activeCard, setActiveCard] = useState<number>(0);

  const handleCardComplete = (cardIndex: number) => {
    const newCompleted = [...completedCards];
    newCompleted[cardIndex] = true;
    setCompletedCards(newCompleted);

    // Move to next card or complete chapter
    if (cardIndex + 1 < completedCards.length) {
      setActiveCard(cardIndex + 1);
    } else {
      // All cards completed
      setTimeout(() => {
        onComplete();
      }, 1000);
    }
  };

  const Card1_1: React.FC = () => {
    const [currentExample, setCurrentExample] = useState(0);
    
    const examples = [
      {
        title: "身高与鞋码",
        description: "一般来说，身高越高，鞋码越大",
        data: [
          { height: 150, shoe: 35 },
          { height: 155, shoe: 36 },
          { height: 160, shoe: 37 },
          { height: 165, shoe: 38 },
          { height: 170, shoe: 40 },
          { height: 175, shoe: 42 }
        ]
      },
      {
        title: "学习时间与成绩",
        description: "学习时间越长，通常成绩越好",
        data: [
          { time: 1, score: 60 },
          { time: 2, score: 65 },
          { time: 3, score: 72 },
          { time: 4, score: 78 },
          { time: 5, score: 85 },
          { time: 6, score: 90 }
        ]
      },
      {
        title: "气温与冰淇淋销量",
        description: "天气越热，冰淇淋卖得越好",
        data: [
          { temp: 15, sales: 20 },
          { temp: 20, sales: 35 },
          { temp: 25, sales: 50 },
          { temp: 30, sales: 70 },
          { temp: 35, sales: 85 },
          { temp: 40, sales: 95 }
        ]
      }
    ];

    const currentExampleData = examples[currentExample];

    return (
      <Card
        title="1.1 生活中的线性关系"
        description="发现我们身边的数学规律"
        isCompleted={completedCards[0]}
        isActive={activeCard === 0}
      >
        <div style={{ width: '100%', textAlign: 'center' }}>
          <h4 className="mb-md">{currentExampleData.title}</h4>
          <p className="caption mb-lg">{currentExampleData.description}</p>
          
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 'var(--spacing-md)' }}>
            <svg width="250" height="150" style={{ background: 'var(--color-bg-secondary)', borderRadius: '8px' }}>
              {currentExampleData.data.map((point, index) => {
                const x = 30 + (index * 35);
                const y = 120 - (point[Object.keys(point)[1] as keyof typeof point] as number - 20) * 2;
                
                return (
                  <motion.circle
                    key={index}
                    cx={x}
                    cy={y}
                    r="4"
                    fill="var(--color-data-point)"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                  />
                );
              })}
              
              {/* Draw connecting line */}
              <motion.path
                d={`M 30,${120 - (currentExampleData.data[0][Object.keys(currentExampleData.data[0])[1] as keyof typeof currentExampleData.data[0]] as number - 20) * 2} L 235,${120 - (currentExampleData.data[currentExampleData.data.length - 1][Object.keys(currentExampleData.data[0])[1] as keyof typeof currentExampleData.data[0]] as number - 20) * 2}`}
                stroke="var(--color-accent)"
                strokeWidth="2"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 0.8 }}
              />
            </svg>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-md)' }}>
            {examples.map((_, index) => (
              <button
                key={index}
                className={`button ${index === currentExample ? '' : 'button-secondary'}`}
                onClick={() => setCurrentExample(index)}
                style={{ fontSize: '12px', padding: '4px 8px' }}
              >
                {index + 1}
              </button>
            ))}
          </div>

          <button
            className="button"
            onClick={() => handleCardComplete(0)}
            disabled={completedCards[0]}
          >
            {completedCards[0] ? '已完成 ✓' : '我理解了'}
          </button>
        </div>
      </Card>
    );
  };

  const Card1_2: React.FC = () => {
    const [lineType, setLineType] = useState<'straight' | 'curved'>('straight');
    const [point1, setPoint1] = useState({ x: 30, y: 90 });
    const [point2, setPoint2] = useState({ x: 220, y: 30 });
    const [controlPoint, setControlPoint] = useState({ x: 125, y: 10 });
    const [isDragging, setIsDragging] = useState<string | null>(null);

    const handleMouseDown = (pointId: string) => {
      setIsDragging(pointId);
    };

    const handleMouseMove = (e: React.MouseEvent<SVGElement>) => {
      if (!isDragging) return;
      
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      // 限制在SVG范围内
      const clampedX = Math.max(15, Math.min(235, x));
      const clampedY = Math.max(15, Math.min(105, y));

      if (isDragging === 'point1') {
        setPoint1({ x: clampedX, y: clampedY });
      } else if (isDragging === 'point2') {
        setPoint2({ x: clampedX, y: clampedY });
      } else if (isDragging === 'control' && lineType === 'curved') {
        setControlPoint({ x: clampedX, y: clampedY });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(null);
    };

    return (
      <Card
        title="1.2 什么是线性？"
        description="直线 vs 曲线的区别"
        isCompleted={completedCards[1]}
        isActive={activeCard === 1}
      >
        <div style={{ width: '100%', textAlign: 'center' }}>
          <p className="caption mb-md">拖动下面的控制点，观察线条的变化</p>
          
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 'var(--spacing-md)' }}>
            <svg 
              width="250" 
              height="120" 
              style={{ background: 'var(--color-bg-secondary)', borderRadius: '8px' }}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            >
              {lineType === 'straight' ? (
                <motion.line
                  x1={point1.x}
                  y1={point1.y}
                  x2={point2.x}
                  y2={point2.y}
                  stroke="var(--color-accent)"
                  strokeWidth="3"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5 }}
                />
              ) : (
                <motion.path
                  d={`M ${point1.x},${point1.y} Q ${controlPoint.x},${controlPoint.y} ${point2.x},${point2.y}`}
                  stroke="var(--color-success)"
                  strokeWidth="3"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5 }}
                />
              )}
              
              <circle 
                cx={point1.x} 
                cy={point1.y} 
                r="6" 
                fill="var(--color-data-point)" 
                style={{ cursor: 'grab' }}
                onMouseDown={(e) => {
                  e.preventDefault();
                  handleMouseDown('point1');
                }}
              />
              <circle 
                cx={point2.x} 
                cy={point2.y} 
                r="6" 
                fill="var(--color-data-point)"
                style={{ cursor: 'grab' }}
                onMouseDown={(e) => {
                  e.preventDefault();
                  handleMouseDown('point2');
                }}
              />
              {lineType === 'curved' && (
                <circle 
                  cx={controlPoint.x} 
                  cy={controlPoint.y} 
                  r="6" 
                  fill="var(--color-error)"
                  style={{ cursor: 'grab' }}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handleMouseDown('control');
                  }}
                />
              )}
            </svg>
          </div>

          <div style={{ marginBottom: 'var(--spacing-md)' }}>
            <p style={{ color: lineType === 'straight' ? 'var(--color-accent)' : 'var(--color-success)' }}>
              {lineType === 'straight' ? '这是一条直线 - 线性关系' : '这是一条曲线 - 非线性关系'}
            </p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-md)' }}>
            <button
              className={`button ${lineType === 'straight' ? '' : 'button-secondary'}`}
              onClick={() => setLineType('straight')}
            >
              直线
            </button>
            <button
              className={`button ${lineType === 'curved' ? '' : 'button-secondary'}`}
              onClick={() => setLineType('curved')}
            >
              曲线
            </button>
          </div>

          <button
            className="button"
            onClick={() => handleCardComplete(1)}
            disabled={completedCards[1]}
          >
            {completedCards[1] ? '已完成 ✓' : '我知道区别了'}
          </button>
        </div>
      </Card>
    );
  };

  const Card1_3: React.FC = () => {
    const [hasAddedPoints, setHasAddedPoints] = useState(false);

    const handleDataChange = (data: any[]) => {
      if (data.length >= 3 && !hasAddedPoints) {
        setHasAddedPoints(true);
      }
    };

    return (
      <Card
        title="1.3 散点图初探"
        description="学会用点来表示数据"
        isCompleted={completedCards[2]}
        isActive={activeCard === 2}
      >
        <div style={{ width: '100%', textAlign: 'center' }}>
          <p className="caption mb-md">点击空白区域添加数据点，双击删除点</p>
          
          <InteractiveChart
            width={280}
            height={180}
            showRegressionLine={false}
            onDataChange={handleDataChange}
          />

          <div style={{ marginTop: 'var(--spacing-md)' }}>
            {hasAddedPoints ? (
              <p className="success-color">太棒了！你已经创建了自己的散点图 🎉</p>
            ) : (
              <p className="caption">试着添加至少3个数据点</p>
            )}
          </div>

          <button
            className="button mt-md"
            onClick={() => handleCardComplete(2)}
            disabled={!hasAddedPoints || completedCards[2]}
          >
            {completedCards[2] ? '已完成 ✓' : hasAddedPoints ? '继续下一章' : '需要添加更多点'}
          </button>
        </div>
      </Card>
    );
  };

  return (
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="title-section text-center mb-lg">第一章：认识线性关系</h2>
        <p className="text-center caption mb-xxl">让我们从生活中的例子开始，探索数据之间的关系</p>

        <div className="grid grid-3">
          <Card1_1 />
          <Card1_2 />
          <Card1_3 />
        </div>

        {completedCards.every(Boolean) && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center mt-xl"
            style={{
              background: 'var(--color-success)',
              color: 'white',
              padding: 'var(--spacing-lg)',
              borderRadius: 'var(--card-radius)',
              margin: 'var(--spacing-xl) auto',
              maxWidth: '400px'
            }}
          >
            <h3>🎉 恭喜完成第一章！</h3>
            <p>你已经掌握了线性关系的基本概念，准备进入下一章学习吧！</p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default Chapter1;