import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import InteractiveChart from '../components/InteractiveChart';
import { generateSampleData, calculateLinearRegression } from '../utils/mathUtils';

interface Chapter2Props {
  onComplete: () => void;
}

const Chapter2: React.FC<Chapter2Props> = ({ onComplete }) => {
  const [completedCards, setCompletedCards] = useState<boolean[]>([false, false, false]);
  const [activeCard, setActiveCard] = useState<number>(0);

  const handleCardComplete = (cardIndex: number) => {
    const newCompleted = [...completedCards];
    newCompleted[cardIndex] = true;
    setCompletedCards(newCompleted);

    if (cardIndex + 1 < completedCards.length) {
      setActiveCard(cardIndex + 1);
    } else {
      setTimeout(() => {
        onComplete();
      }, 1000);
    }
  };

  const Card2_1: React.FC = () => {
    const [data] = useState(generateSampleData('positive', 6));
    const [userSlope, setUserSlope] = useState(1);
    const [userIntercept, setUserIntercept] = useState(2);
    const [showOptimal, setShowOptimal] = useState(false);

    const actualRegression = calculateLinearRegression(data);
    
    const calculateError = () => {
      return data.reduce((sum, point) => {
        const predicted = userSlope * point.x + userIntercept;
        return sum + Math.pow(point.y - predicted, 2);
      }, 0);
    };

    const userError = calculateError();
    const optimalError = data.reduce((sum, point) => {
      const predicted = actualRegression.slope * point.x + actualRegression.intercept;
      return sum + Math.pow(point.y - predicted, 2);
    }, 0);

    return (
      <Card
        title="2.1 寻找最佳直线"
        description="什么样的直线最适合这些数据？"
        isCompleted={completedCards[0]}
        isActive={activeCard === 0}
      >
        <div style={{ width: '100%' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 'var(--spacing-md)' }}>
            <svg width="280" height="200" style={{ background: 'var(--color-bg-secondary)', borderRadius: '8px' }}>
              {/* Grid */}
              <defs>
                <pattern id="grid2-1" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e0e0e0" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect x="30" y="30" width="220" height="140" fill="url(#grid2-1)" />

              {/* Axes */}
              <line x1="30" y1="170" x2="250" y2="170" stroke="var(--color-text-primary)" strokeWidth="2" />
              <line x1="30" y1="30" x2="30" y2="170" stroke="var(--color-text-primary)" strokeWidth="2" />

              {/* Data points */}
              {data.map((point, index) => {
                const x = 30 + (point.x / 10) * 220;
                const y = 170 - (point.y / 10) * 140;
                return (
                  <circle
                    key={index}
                    cx={x}
                    cy={y}
                    r="5"
                    fill="var(--color-data-point)"
                    stroke="white"
                    strokeWidth="2"
                  />
                );
              })}

              {/* User's line */}
              <line
                x1="30"
                y1={170 - (userIntercept / 10) * 140}
                x2="250"
                y2={170 - ((userSlope * 10 + userIntercept) / 10) * 140}
                stroke="var(--color-error)"
                strokeWidth="3"
                strokeDasharray="5,5"
              />

              {/* Optimal line (if shown) */}
              {showOptimal && (
                <line
                  x1="30"
                  y1={170 - (actualRegression.intercept / 10) * 140}
                  x2="250"
                  y2={170 - ((actualRegression.slope * 10 + actualRegression.intercept) / 10) * 140}
                  stroke="var(--color-success)"
                  strokeWidth="3"
                />
              )}
            </svg>
          </div>

          <div style={{ marginBottom: 'var(--spacing-md)' }}>
            <div style={{ marginBottom: 'var(--spacing-sm)' }}>
              <label style={{ fontSize: '14px', marginBottom: '4px', display: 'block' }}>
                斜率: {userSlope.toFixed(1)}
              </label>
              <input
                type="range"
                min="-2"
                max="3"
                step="0.1"
                value={userSlope}
                onChange={(e) => setUserSlope(parseFloat(e.target.value))}
                style={{ width: '100%' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '14px', marginBottom: '4px', display: 'block' }}>
                截距: {userIntercept.toFixed(1)}
              </label>
              <input
                type="range"
                min="-2"
                max="8"
                step="0.1"
                value={userIntercept}
                onChange={(e) => setUserIntercept(parseFloat(e.target.value))}
                style={{ width: '100%' }}
              />
            </div>
          </div>

          <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-md)' }}>
            <p style={{ fontSize: '14px' }}>
              你的误差值: <span style={{ color: 'var(--color-error)' }}>{userError.toFixed(2)}</span>
              {showOptimal && (
                <><br/>最佳误差值: <span style={{ color: 'var(--color-success)' }}>{optimalError.toFixed(2)}</span></>
              )}
            </p>
          </div>

          <div style={{ display: 'flex', gap: 'var(--spacing-sm)', justifyContent: 'center' }}>
            <button
              className="button button-secondary"
              onClick={() => setShowOptimal(!showOptimal)}
            >
              {showOptimal ? '隐藏最佳线' : '显示最佳线'}
            </button>
            <button
              className="button"
              onClick={() => handleCardComplete(0)}
              disabled={completedCards[0]}
            >
              {completedCards[0] ? '已完成 ✓' : '我明白了'}
            </button>
          </div>
        </div>
      </Card>
    );
  };

  const Card2_2: React.FC = () => {
    const [data] = useState(generateSampleData('positive', 5));
    const [selectedPoint, setSelectedPoint] = useState<number | null>(null);
    
    const regression = calculateLinearRegression(data);

    return (
      <Card
        title="2.2 误差的概念"
        description="预测值与实际值的差异"
        isCompleted={completedCards[1]}
        isActive={activeCard === 1}
      >
        <div style={{ width: '100%' }}>
          <p className="caption text-center mb-md">点击数据点查看误差</p>
          
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 'var(--spacing-md)' }}>
            <svg width="280" height="200" style={{ background: 'var(--color-bg-secondary)', borderRadius: '8px' }}>
              {/* Grid */}
              <rect x="30" y="30" width="220" height="140" fill="url(#grid2-1)" />

              {/* Axes */}
              <line x1="30" y1="170" x2="250" y2="170" stroke="var(--color-text-primary)" strokeWidth="2" />
              <line x1="30" y1="30" x2="30" y2="170" stroke="var(--color-text-primary)" strokeWidth="2" />

              {/* Regression line */}
              <line
                x1="30"
                y1={170 - (regression.intercept / 10) * 140}
                x2="250"
                y2={170 - ((regression.slope * 10 + regression.intercept) / 10) * 140}
                stroke="var(--color-accent)"
                strokeWidth="3"
              />

              {/* Data points and error lines */}
              {data.map((point, index) => {
                const x = 30 + (point.x / 10) * 220;
                const y = 170 - (point.y / 10) * 140;
                const predictedY = regression.slope * point.x + regression.intercept;
                const predictedScreenY = 170 - (predictedY / 10) * 140;
                const error = point.y - predictedY;
                
                return (
                  <g key={index}>
                    {/* Error line */}
                    {(selectedPoint === null || selectedPoint === index) && (
                      <motion.line
                        x1={x}
                        y1={y}
                        x2={x}
                        y2={predictedScreenY}
                        stroke={selectedPoint === index ? "var(--color-error)" : "rgba(255, 59, 48, 0.3)"}
                        strokeWidth={selectedPoint === index ? "3" : "2"}
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ delay: index * 0.1 }}
                      />
                    )}
                    
                    {/* Data point */}
                    <circle
                      cx={x}
                      cy={y}
                      r={selectedPoint === index ? "8" : "5"}
                      fill="var(--color-data-point)"
                      stroke="white"
                      strokeWidth="2"
                      style={{ cursor: 'pointer' }}
                      onClick={() => setSelectedPoint(selectedPoint === index ? null : index)}
                    />
                    
                    {/* Predicted point */}
                    <circle
                      cx={x}
                      cy={predictedScreenY}
                      r="3"
                      fill="var(--color-accent)"
                      opacity={selectedPoint === index ? 1 : 0.3}
                    />
                    
                    {/* Error value */}
                    {selectedPoint === index && (
                      <text
                        x={x + 10}
                        y={(y + predictedScreenY) / 2}
                        fontSize="12"
                        fill="var(--color-error)"
                      >
                        {error > 0 ? '+' : ''}{error.toFixed(1)}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-md)' }}>
            {selectedPoint !== null ? (
              <div>
                <p style={{ fontSize: '14px', marginBottom: '4px' }}>
                  实际值: <span style={{ color: 'var(--color-data-point)' }}>{data[selectedPoint].y.toFixed(1)}</span>
                </p>
                <p style={{ fontSize: '14px', marginBottom: '4px' }}>
                  预测值: <span style={{ color: 'var(--color-accent)' }}>
                    {(regression.slope * data[selectedPoint].x + regression.intercept).toFixed(1)}
                  </span>
                </p>
                <p style={{ fontSize: '14px' }}>
                  误差: <span style={{ color: 'var(--color-error)' }}>
                    {(data[selectedPoint].y - (regression.slope * data[selectedPoint].x + regression.intercept)).toFixed(1)}
                  </span>
                </p>
              </div>
            ) : (
              <p className="caption">选择一个数据点查看详细信息</p>
            )}
          </div>

          <div style={{ textAlign: 'center' }}>
            <button
              className="button"
              onClick={() => handleCardComplete(1)}
              disabled={completedCards[1]}
            >
              {completedCards[1] ? '已完成 ✓' : '我理解误差了'}
            </button>
          </div>
        </div>
      </Card>
    );
  };

  const Card2_3: React.FC = () => {
    const [data] = useState(generateSampleData('positive', 4));
    const [userSlope, setUserSlope] = useState(1);
    const [userIntercept, setUserIntercept] = useState(2);
    
    const regression = calculateLinearRegression(data);
    
    const calculateErrorSquares = (slope: number, intercept: number) => {
      return data.map(point => {
        const predicted = slope * point.x + intercept;
        const error = point.y - predicted;
        return Math.pow(error, 2);
      });
    };

    const userErrors = calculateErrorSquares(userSlope, userIntercept);
    const optimalErrors = calculateErrorSquares(regression.slope, regression.intercept);

    return (
      <Card
        title="2.3 最小二乘法（简化版）"
        description="用积木理解误差平方和"
        isCompleted={completedCards[2]}
        isActive={activeCard === 2}
      >
        <div style={{ width: '100%' }}>
          <p className="caption text-center mb-md">调整直线，让"积木塔"最矮</p>
          
          <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: 'var(--spacing-md)' }}>
            <div style={{ textAlign: 'center' }}>
              <h4 style={{ fontSize: '14px', marginBottom: '8px' }}>你的结果</h4>
              <div style={{ display: 'flex', gap: '4px', alignItems: 'end', height: '80px' }}>
                {userErrors.map((error, index) => (
                  <motion.div
                    key={index}
                    style={{
                      width: '20px',
                      height: `${Math.min(error * 10, 70)}px`,
                      background: 'var(--color-error)',
                      borderRadius: '2px 2px 0 0'
                    }}
                    initial={{ height: 0 }}
                    animate={{ height: `${Math.min(error * 10, 70)}px` }}
                    transition={{ duration: 0.3 }}
                  />
                ))}
              </div>
              <p style={{ fontSize: '12px', marginTop: '4px' }}>
                总误差: {userErrors.reduce((a, b) => a + b, 0).toFixed(1)}
              </p>
            </div>

            <div style={{ textAlign: 'center' }}>
              <h4 style={{ fontSize: '14px', marginBottom: '8px' }}>最佳结果</h4>
              <div style={{ display: 'flex', gap: '4px', alignItems: 'end', height: '80px' }}>
                {optimalErrors.map((error, index) => (
                  <div
                    key={index}
                    style={{
                      width: '20px',
                      height: `${Math.min(error * 10, 70)}px`,
                      background: 'var(--color-success)',
                      borderRadius: '2px 2px 0 0'
                    }}
                  />
                ))}
              </div>
              <p style={{ fontSize: '12px', marginTop: '4px' }}>
                总误差: {optimalErrors.reduce((a, b) => a + b, 0).toFixed(1)}
              </p>
            </div>
          </div>

          <div style={{ marginBottom: 'var(--spacing-md)' }}>
            <div style={{ marginBottom: 'var(--spacing-sm)' }}>
              <label style={{ fontSize: '14px', marginBottom: '4px', display: 'block' }}>
                斜率: {userSlope.toFixed(1)}
              </label>
              <input
                type="range"
                min="0"
                max="2"
                step="0.1"
                value={userSlope}
                onChange={(e) => setUserSlope(parseFloat(e.target.value))}
                style={{ width: '100%' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '14px', marginBottom: '4px', display: 'block' }}>
                截距: {userIntercept.toFixed(1)}
              </label>
              <input
                type="range"
                min="0"
                max="5"
                step="0.1"
                value={userIntercept}
                onChange={(e) => setUserIntercept(parseFloat(e.target.value))}
                style={{ width: '100%' }}
              />
            </div>
          </div>

          <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-md)' }}>
            <p style={{ fontSize: '14px' }}>
              目标：让你的总误差接近最佳值！
            </p>
            {Math.abs(userErrors.reduce((a, b) => a + b, 0) - optimalErrors.reduce((a, b) => a + b, 0)) < 1 && (
              <p style={{ color: 'var(--color-success)', fontSize: '14px', marginTop: '4px' }}>
                🎉 太棒了！你找到了最佳线！
              </p>
            )}
          </div>

          <div style={{ textAlign: 'center' }}>
            <button
              className="button"
              onClick={() => handleCardComplete(2)}
              disabled={completedCards[2]}
            >
              {completedCards[2] ? '已完成 ✓' : '我明白最小二乘法了'}
            </button>
          </div>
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
        <h2 className="title-section text-center mb-lg">第二章：理解线性回归</h2>
        <p className="text-center caption mb-xxl">学会找到最适合数据的直线</p>

        <div className="grid grid-3">
          <Card2_1 />
          <Card2_2 />
          <Card2_3 />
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
            <h3>🎉 恭喜完成第二章！</h3>
            <p>你已经理解了线性回归的核心概念，现在可以开始实际操作了！</p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default Chapter2;