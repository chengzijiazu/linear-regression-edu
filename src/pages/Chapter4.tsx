import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import { calculateLinearRegression } from '../utils/mathUtils';

interface Chapter4Props {
  onComplete: () => void;
}

const Chapter4: React.FC<Chapter4Props> = ({ onComplete }) => {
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

  const Card4_1: React.FC = () => {
    const [slopeValue, setSlopeValue] = useState(2);
    const [showExplanation, setShowExplanation] = useState(false);

    // Generate data points to demonstrate slope
    const generateSlopeData = (slope: number) => {
      // Start from a baseline that keeps all points visible
      const baseY = 7; // Center the line in our Y range (0-15)
      return [
        { x: 1, y: baseY + slope * (1 - 3) }, // x=1: baseY + slope*(-2)
        { x: 2, y: baseY + slope * (2 - 3) }, // x=2: baseY + slope*(-1)
        { x: 3, y: baseY + slope * (3 - 3) }, // x=3: baseY + slope*(0) = baseY
        { x: 4, y: baseY + slope * (4 - 3) }, // x=4: baseY + slope*(1)
        { x: 5, y: baseY + slope * (5 - 3) }  // x=5: baseY + slope*(2)
      ];
    };

    const data = generateSlopeData(slopeValue);
    
    // Use fixed Y range to clearly show slope changes
    const fixedMinY = -10;
    const fixedMaxY = 20;

    const scaleX = (x: number) => 50 + ((x - 1) / 4) * 200;
    const scaleY = (y: number) => 150 - ((y - fixedMinY) / (fixedMaxY - fixedMinY)) * 100;

    return (
      <Card
        title="4.1 斜率的含义"
        description="理解斜率如何影响直线"
        isCompleted={completedCards[0]}
        isActive={activeCard === 0}
      >
        <div style={{ width: '100%', textAlign: 'center' }}>
          <p className="caption mb-md">
            调整斜率滑块，观察直线如何变化
          </p>
          
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 'var(--spacing-md)' }}>
            <svg width="300" height="200" style={{ background: 'var(--color-bg-secondary)', borderRadius: '8px' }}>
              {/* Grid */}
              <defs>
                <pattern id="grid4-1" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e0e0e0" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect x="30" y="30" width="240" height="140" fill="url(#grid4-1)" />

              {/* Axes */}
              <line x1="50" y1="150" x2="250" y2="150" stroke="var(--color-text-primary)" strokeWidth="2" />
              <line x1="50" y1="50" x2="50" y2="150" stroke="var(--color-text-primary)" strokeWidth="2" />

              {/* Y-axis labels */}
              {[0, 5, 10, 15].map(value => (
                <text
                  key={value}
                  x="42"
                  y={scaleY(value) + 4}
                  textAnchor="end"
                  fontSize="10"
                  fill="var(--color-text-primary)"
                >
                  {value}
                </text>
              ))}

              {/* X-axis labels */}
              {[1, 2, 3, 4, 5].map(value => (
                <text
                  key={value}
                  x={scaleX(value)}
                  y="168"
                  textAnchor="middle"
                  fontSize="10"
                  fill="var(--color-text-primary)"
                >
                  {value}
                </text>
              ))}

              {/* Data points */}
              {data.map((point, index) => (
                <circle
                  key={index}
                  cx={scaleX(point.x)}
                  cy={scaleY(point.y)}
                  r="4"
                  fill="var(--color-data-point)"
                  stroke="white"
                  strokeWidth="2"
                />
              ))}

              {/* Regression line */}
              <line
                x1={scaleX(1)}
                y1={scaleY(data[0].y)}
                x2={scaleX(5)}
                y2={scaleY(data[4].y)}
                stroke="var(--color-accent)"
                strokeWidth="3"
              />

              {/* Slope triangle */}
              {showExplanation && (
                <g>
                  <line
                    x1={scaleX(2)}
                    y1={scaleY(data[1].y)}
                    x2={scaleX(3)}
                    y2={scaleY(data[1].y)}
                    stroke="var(--color-error)"
                    strokeWidth="2"
                  />
                  <line
                    x1={scaleX(3)}
                    y1={scaleY(data[1].y)}
                    x2={scaleX(3)}
                    y2={scaleY(data[2].y)}
                    stroke="var(--color-error)"
                    strokeWidth="2"
                  />
                  <text
                    x={scaleX(2.5)}
                    y={scaleY(data[1].y) + 15}
                    textAnchor="middle"
                    fontSize="12"
                    fill="var(--color-error)"
                  >
                    Δx = 1
                  </text>
                  <text
                    x={scaleX(3) + 20}
                    y={scaleY((data[1].y + data[2].y) / 2)}
                    textAnchor="middle"
                    fontSize="12"
                    fill="var(--color-error)"
                  >
                    Δy = {slopeValue}
                  </text>
                </g>
              )}

              {/* Labels */}
              <text x="150" y="185" textAnchor="middle" fontSize="12" fill="var(--color-text-primary)">
                x
              </text>
              <text x="35" y="100" textAnchor="middle" fontSize="12" fill="var(--color-text-primary)" transform="rotate(-90, 35, 100)">
                y
              </text>
            </svg>
          </div>

          <div style={{ marginBottom: 'var(--spacing-md)' }}>
            <label style={{ fontSize: '14px', display: 'block', marginBottom: '8px' }}>
              斜率: {slopeValue}
            </label>
            <input
              type="range"
              min="-3"
              max="5"
              step="0.5"
              value={slopeValue}
              onChange={(e) => setSlopeValue(parseFloat(e.target.value))}
              style={{ width: '100%' }}
            />
          </div>

          <div style={{ 
            background: 'var(--color-bg-secondary)',
            padding: 'var(--spacing-md)',
            borderRadius: 'var(--spacing-sm)',
            marginBottom: 'var(--spacing-md)',
            fontSize: '14px'
          }}>
            <div style={{ marginBottom: '8px' }}>
              <strong>当前方程:</strong> y = {slopeValue}x + 2
            </div>
            <div style={{ color: 'var(--color-accent)' }}>
              {slopeValue > 0 ? '正斜率：y随x增加而增加' : 
               slopeValue < 0 ? '负斜率：y随x增加而减少' : 
               '零斜率：y保持不变'}
            </div>
          </div>

          <div style={{ 
            display: 'flex', 
            gap: 'var(--spacing-sm)', 
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button
              className="button button-secondary"
              onClick={() => setShowExplanation(!showExplanation)}
            >
              {showExplanation ? '隐藏' : '显示'}几何解释
            </button>
            <button
              className="button"
              onClick={() => handleCardComplete(0)}
              disabled={completedCards[0]}
            >
              {completedCards[0] ? '已完成 ✓' : '我理解了斜率'}
            </button>
          </div>

          {showExplanation && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                marginTop: 'var(--spacing-md)',
                padding: 'var(--spacing-md)',
                background: 'var(--color-bg-tertiary)',
                borderRadius: 'var(--spacing-sm)',
                fontSize: '13px',
                textAlign: 'left'
              }}
            >
              <strong>斜率的几何意义：</strong><br />
              斜率 = 上升量 ÷ 前进量 = Δy ÷ Δx<br />
              • 斜率为 {slopeValue} 意味着x每增加1，y就增加 {slopeValue}<br />
              • 斜率的绝对值越大，直线越陡峭
            </motion.div>
          )}
        </div>
      </Card>
    );
  };

  const Card4_2: React.FC = () => {
    const [interceptValue, setInterceptValue] = useState(5);
    const [showMovement, setShowMovement] = useState(false);

    // Generate data points to demonstrate intercept
    const generateInterceptData = (intercept: number) => {
      return [
        { x: 0, y: intercept },
        { x: 1, y: intercept + 2 },
        { x: 2, y: intercept + 4 },
        { x: 3, y: intercept + 6 },
        { x: 4, y: intercept + 8 }
      ];
    };

    const data = generateInterceptData(interceptValue);
    const scaleX = (x: number) => 50 + (x / 4) * 200;
    const scaleY = (y: number) => 150 - ((y - 0) / 15) * 100;

    return (
      <Card
        title="4.2 截距的作用"
        description="探索y轴截距的影响"
        isCompleted={completedCards[1]}
        isActive={activeCard === 1}
      >
        <div style={{ width: '100%', textAlign: 'center' }}>
          <p className="caption mb-md">
            调整截距滑块，观察直线如何上下移动
          </p>
          
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 'var(--spacing-md)' }}>
            <svg width="300" height="200" style={{ background: 'var(--color-bg-secondary)', borderRadius: '8px' }}>
              {/* Grid */}
              <rect x="30" y="30" width="240" height="140" fill="url(#grid4-1)" />

              {/* Axes */}
              <line x1="50" y1="150" x2="250" y2="150" stroke="var(--color-text-primary)" strokeWidth="2" />
              <line x1="50" y1="50" x2="50" y2="150" stroke="var(--color-text-primary)" strokeWidth="2" />

              {/* Y-axis numbers */}
              {[0, 5, 10, 15].map(value => (
                <text
                  key={value}
                  x="40"
                  y={scaleY(value) + 4}
                  textAnchor="end"
                  fontSize="10"
                  fill="var(--color-text-primary)"
                >
                  {value}
                </text>
              ))}

              {/* Reference line (intercept = 5) */}
              <line
                x1={scaleX(0)}
                y1={scaleY(5)}
                x2={scaleX(4)}
                y2={scaleY(13)}
                stroke="#ccc"
                strokeWidth="2"
                strokeDasharray="3,3"
                opacity={showMovement ? 1 : 0}
              />

              {/* Current line */}
              <line
                x1={scaleX(0)}
                y1={scaleY(data[0].y)}
                x2={scaleX(4)}
                y2={scaleY(data[4].y)}
                stroke="var(--color-accent)"
                strokeWidth="3"
              />

              {/* Data points */}
              {data.map((point, index) => (
                <circle
                  key={index}
                  cx={scaleX(point.x)}
                  cy={scaleY(point.y)}
                  r="4"
                  fill="var(--color-data-point)"
                  stroke="white"
                  strokeWidth="2"
                />
              ))}

              {/* Highlight y-intercept */}
              <circle
                cx={scaleX(0)}
                cy={scaleY(interceptValue)}
                r="6"
                fill="var(--color-success)"
                stroke="white"
                strokeWidth="3"
              />

              {/* Y-intercept label */}
              <text
                x={scaleX(0) + 15}
                y={scaleY(interceptValue) - 10}
                fontSize="12"
                fill="var(--color-success)"
                fontWeight="bold"
              >
                y轴截距 = {interceptValue}
              </text>

              {/* Labels */}
              <text x="150" y="185" textAnchor="middle" fontSize="12" fill="var(--color-text-primary)">
                x
              </text>
              <text x="35" y="100" textAnchor="middle" fontSize="12" fill="var(--color-text-primary)" transform="rotate(-90, 35, 100)">
                y
              </text>
            </svg>
          </div>

          <div style={{ marginBottom: 'var(--spacing-md)' }}>
            <label style={{ fontSize: '14px', display: 'block', marginBottom: '8px' }}>
              y轴截距: {interceptValue}
            </label>
            <input
              type="range"
              min="0"
              max="12"
              step="1"
              value={interceptValue}
              onChange={(e) => setInterceptValue(parseInt(e.target.value))}
              style={{ width: '100%' }}
            />
          </div>

          <div style={{ 
            background: 'var(--color-bg-secondary)',
            padding: 'var(--spacing-md)',
            borderRadius: 'var(--spacing-sm)',
            marginBottom: 'var(--spacing-md)',
            fontSize: '14px'
          }}>
            <div style={{ marginBottom: '8px' }}>
              <strong>当前方程:</strong> y = 2x + {interceptValue}
            </div>
            <div style={{ color: 'var(--color-accent)' }}>
              当x = 0时，y = {interceptValue}（这就是y轴截距）
            </div>
          </div>

          <div style={{ 
            display: 'flex', 
            gap: 'var(--spacing-sm)', 
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button
              className="button button-secondary"
              onClick={() => setShowMovement(!showMovement)}
            >
              {showMovement ? '隐藏' : '显示'}参考线
            </button>
            <button
              className="button"
              onClick={() => handleCardComplete(1)}
              disabled={completedCards[1]}
            >
              {completedCards[1] ? '已完成 ✓' : '我理解了截距'}
            </button>
          </div>

          {showMovement && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                marginTop: 'var(--spacing-md)',
                padding: 'var(--spacing-md)',
                background: 'var(--color-bg-tertiary)',
                borderRadius: 'var(--spacing-sm)',
                fontSize: '13px',
                textAlign: 'left'
              }}
            >
              <strong>截距的作用：</strong><br />
              • y轴截距决定直线与y轴的交点<br />
              • 改变截距会让整条直线上下平移<br />
              • 截距不影响直线的倾斜度（斜率）<br />
              • 灰色虚线是参考线（截距=5）
            </motion.div>
          )}
        </div>
      </Card>
    );
  };

  const Card4_3: React.FC = () => {
    const [selectedDataset, setSelectedDataset] = useState(0);
    const [showRSquaredExplanation, setShowRSquaredExplanation] = useState(false);

    // Different correlation strength datasets
    const correlationDatasets = [
      {
        name: "强正相关 (R² ≈ 0.95)",
        data: [
          { x: 1, y: 2.1 }, { x: 2, y: 4.0 }, { x: 3, y: 5.8 },
          { x: 4, y: 8.2 }, { x: 5, y: 9.9 }, { x: 6, y: 12.1 }
        ]
      },
      {
        name: "中等正相关 (R² ≈ 0.70)",
        data: [
          { x: 1, y: 2.5 }, { x: 2, y: 3.8 }, { x: 3, y: 6.2 },
          { x: 4, y: 7.1 }, { x: 5, y: 10.3 }, { x: 6, y: 11.8 }
        ]
      },
      {
        name: "弱相关 (R² ≈ 0.30)",
        data: [
          { x: 1, y: 3.2 }, { x: 2, y: 2.8 }, { x: 3, y: 7.1 },
          { x: 4, y: 5.9 }, { x: 5, y: 9.2 }, { x: 6, y: 8.5 }
        ]
      }
    ];

    const currentData = correlationDatasets[selectedDataset];
    const regression = calculateLinearRegression(currentData.data);

    const maxX = Math.max(...currentData.data.map(d => d.x));
    const minX = Math.min(...currentData.data.map(d => d.x));
    const maxY = Math.max(...currentData.data.map(d => d.y));
    const minY = Math.min(...currentData.data.map(d => d.y));

    const scaleX = (x: number) => 50 + ((x - minX) / (maxX - minX)) * 200;
    const scaleY = (y: number) => 150 - ((y - minY) / (maxY - minY)) * 100;

    return (
      <Card
        title="4.3 相关性强度"
        description="理解R²系数的含义"
        isCompleted={completedCards[2]}
        isActive={activeCard === 2}
      >
        <div style={{ width: '100%', textAlign: 'center' }}>
          <p className="caption mb-md">
            比较不同相关性强度的数据集
          </p>
          
          <div style={{ marginBottom: 'var(--spacing-md)' }}>
            <select
              value={selectedDataset}
              onChange={(e) => setSelectedDataset(parseInt(e.target.value))}
              style={{
                width: '100%',
                padding: '8px',
                borderRadius: '6px',
                border: '1px solid var(--color-bg-tertiary)',
                fontSize: '14px'
              }}
            >
              {correlationDatasets.map((dataset, index) => (
                <option key={index} value={index}>
                  {dataset.name}
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 'var(--spacing-md)' }}>
            <svg width="300" height="200" style={{ background: 'var(--color-bg-secondary)', borderRadius: '8px' }}>
              {/* Grid */}
              <rect x="30" y="30" width="240" height="140" fill="url(#grid4-1)" />

              {/* Axes */}
              <line x1="50" y1="150" x2="250" y2="150" stroke="var(--color-text-primary)" strokeWidth="2" />
              <line x1="50" y1="50" x2="50" y2="150" stroke="var(--color-text-primary)" strokeWidth="2" />

              {/* Regression line */}
              <line
                x1={scaleX(minX)}
                y1={scaleY(regression.slope * minX + regression.intercept)}
                x2={scaleX(maxX)}
                y2={scaleY(regression.slope * maxX + regression.intercept)}
                stroke="var(--color-accent)"
                strokeWidth="3"
              />

              {/* Data points */}
              {currentData.data.map((point, index) => (
                <circle
                  key={index}
                  cx={scaleX(point.x)}
                  cy={scaleY(point.y)}
                  r="5"
                  fill="var(--color-data-point)"
                  stroke="white"
                  strokeWidth="2"
                />
              ))}

              {/* Error lines if explanation is shown */}
              {showRSquaredExplanation && currentData.data.map((point, index) => {
                const predictedY = regression.slope * point.x + regression.intercept;
                return (
                  <line
                    key={`error-${index}`}
                    x1={scaleX(point.x)}
                    y1={scaleY(point.y)}
                    x2={scaleX(point.x)}
                    y2={scaleY(predictedY)}
                    stroke="var(--color-error)"
                    strokeWidth="1"
                    strokeDasharray="2,2"
                  />
                );
              })}

              {/* Labels */}
              <text x="150" y="185" textAnchor="middle" fontSize="12" fill="var(--color-text-primary)">
                x
              </text>
              <text x="35" y="100" textAnchor="middle" fontSize="12" fill="var(--color-text-primary)" transform="rotate(-90, 35, 100)">
                y
              </text>
            </svg>
          </div>

          <div style={{ 
            background: 'var(--color-bg-secondary)',
            padding: 'var(--spacing-md)',
            borderRadius: 'var(--spacing-sm)',
            marginBottom: 'var(--spacing-md)',
            fontSize: '14px'
          }}>
            <div style={{ marginBottom: '8px' }}>
              <strong>回归方程:</strong> y = {regression.slope.toFixed(2)}x + {regression.intercept.toFixed(2)}
            </div>
            <div style={{ marginBottom: '8px' }}>
              <strong>R² 系数:</strong> <span style={{ 
                color: regression.rSquared > 0.8 ? 'var(--color-success)' : 
                      regression.rSquared > 0.5 ? 'var(--color-accent)' : 'var(--color-error)'
              }}>
                {regression.rSquared.toFixed(3)}
              </span>
            </div>
            <div style={{ fontSize: '12px', opacity: 0.8 }}>
              {regression.rSquared > 0.8 ? '强相关：数据点很接近回归线' :
               regression.rSquared > 0.5 ? '中等相关：数据点较接近回归线' :
               '弱相关：数据点较分散'}
            </div>
          </div>

          <div style={{ 
            display: 'flex', 
            gap: 'var(--spacing-sm)', 
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button
              className="button button-secondary"
              onClick={() => setShowRSquaredExplanation(!showRSquaredExplanation)}
            >
              {showRSquaredExplanation ? '隐藏' : '显示'}误差线
            </button>
            <button
              className="button"
              onClick={() => handleCardComplete(2)}
              disabled={completedCards[2]}
            >
              {completedCards[2] ? '已完成 ✓' : '我理解了相关性'}
            </button>
          </div>

          {showRSquaredExplanation && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                marginTop: 'var(--spacing-md)',
                padding: 'var(--spacing-md)',
                background: 'var(--color-bg-tertiary)',
                borderRadius: 'var(--spacing-sm)',
                fontSize: '13px',
                textAlign: 'left'
              }}
            >
              <strong>R² 系数的含义：</strong><br />
              • R² 范围从 0 到 1，值越接近1，相关性越强<br />
              • R² = 0.8 意味着80%的y变化可以用x来解释<br />
              • 红色虚线显示每个点到回归线的距离（误差）<br />
              • 误差越小，R² 值越高，相关性越强
            </motion.div>
          )}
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
        <h2 className="title-section text-center mb-lg">第四章：深入理解</h2>
        <p className="text-center caption mb-xxl">深入探索线性回归的核心概念</p>

        <div className="grid grid-3">
          <Card4_1 />
          <Card4_2 />
          <Card4_3 />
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
            <h3>🎉 恭喜完成第四章！</h3>
            <p>你已经深入理解了线性回归的核心概念，现在可以应用到实际问题中了！</p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default Chapter4;