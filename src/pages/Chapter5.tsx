import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import { calculateLinearRegression } from '../utils/mathUtils';

interface Chapter5Props {
  onComplete: () => void;
}

const Chapter5: React.FC<Chapter5Props> = ({ onComplete }) => {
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

  const Card5_1: React.FC = () => {
    const [selectedTemp, setSelectedTemp] = useState(25);
    const [prediction, setPrediction] = useState<number | null>(null);
    const [showPrediction, setShowPrediction] = useState(false);

    // Ice cream sales data (temperature vs sales)
    const iceCreamData = [
      { x: 15, y: 25, id: "temp-1" },
      { x: 18, y: 32, id: "temp-2" },
      { x: 22, y: 42, id: "temp-3" },
      { x: 25, y: 55, id: "temp-4" },
      { x: 28, y: 68, id: "temp-5" },
      { x: 32, y: 82, id: "temp-6" },
      { x: 35, y: 95, id: "temp-7" }
    ];

    const regression = calculateLinearRegression(iceCreamData);

    const makePrediction = () => {
      const predictedSales = regression.slope * selectedTemp + regression.intercept;
      setPrediction(Math.max(0, Math.round(predictedSales)));
      setShowPrediction(true);
    };

    const scaleX = (x: number) => 50 + ((x - 15) / 20) * 200;
    const scaleY = (y: number) => 150 - ((y - 20) / 80) * 100;

    return (
      <Card
        title="5.1 气温与冰淇淋销量"
        description="预测冰淇淋店的销量"
        isCompleted={completedCards[0]}
        isActive={activeCard === 0}
      >
        <div style={{ width: '100%', textAlign: 'center' }}>
          <p className="caption mb-md">
            某冰淇淋店想根据天气预报预测明天的销量
          </p>
          
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 'var(--spacing-md)' }}>
            <svg width="300" height="200" style={{ background: 'var(--color-bg-secondary)', borderRadius: '8px' }}>
              {/* Grid */}
              <defs>
                <pattern id="grid5-1" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e0e0e0" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect x="30" y="30" width="240" height="140" fill="url(#grid5-1)" />

              {/* Axes */}
              <line x1="50" y1="150" x2="250" y2="150" stroke="var(--color-text-primary)" strokeWidth="2" />
              <line x1="50" y1="50" x2="50" y2="150" stroke="var(--color-text-primary)" strokeWidth="2" />

              {/* Regression line */}
              <line
                x1={scaleX(15)}
                y1={scaleY(regression.slope * 15 + regression.intercept)}
                x2={scaleX(35)}
                y2={scaleY(regression.slope * 35 + regression.intercept)}
                stroke="var(--color-accent)"
                strokeWidth="3"
              />

              {/* Historical data points */}
              {iceCreamData.map((point, index) => (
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

              {/* Prediction point */}
              {showPrediction && prediction && (
                <circle
                  cx={scaleX(selectedTemp)}
                  cy={scaleY(prediction)}
                  r="6"
                  fill="var(--color-success)"
                  stroke="white"
                  strokeWidth="3"
                />
              )}

              {/* Prediction line */}
              {showPrediction && prediction && (
                <line
                  x1={scaleX(selectedTemp)}
                  y1={scaleY(prediction)}
                  x2={scaleX(selectedTemp)}
                  y2="150"
                  stroke="var(--color-success)"
                  strokeWidth="2"
                  strokeDasharray="3,3"
                />
              )}

              {/* Axis labels */}
              <text x="150" y="185" textAnchor="middle" fontSize="12" fill="var(--color-text-primary)">
                气温 (°C)
              </text>
              <text x="25" y="100" textAnchor="middle" fontSize="12" fill="var(--color-text-primary)" transform="rotate(-90, 25, 100)">
                销量 (杯)
              </text>

              {/* Temperature marker */}
              <text
                x={scaleX(selectedTemp)}
                y="168"
                textAnchor="middle"
                fontSize="11"
                fill="var(--color-accent)"
                fontWeight="bold"
              >
                {selectedTemp}°C
              </text>
            </svg>
          </div>

          <div style={{ marginBottom: 'var(--spacing-md)' }}>
            <label style={{ fontSize: '14px', display: 'block', marginBottom: '8px' }}>
              明天气温预报: {selectedTemp}°C
            </label>
            <input
              type="range"
              min="15"
              max="35"
              step="1"
              value={selectedTemp}
              onChange={(e) => {
                setSelectedTemp(parseInt(e.target.value));
                setShowPrediction(false);
                setPrediction(null);
              }}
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
              <strong>历史数据回归方程:</strong>
            </div>
            <div style={{ color: 'var(--color-accent)', marginBottom: '8px' }}>
              销量 = {regression.slope.toFixed(2)} × 气温 + {regression.intercept.toFixed(1)}
            </div>
            <div style={{ fontSize: '12px', opacity: 0.8 }}>
              相关系数 R² = {regression.rSquared.toFixed(3)}
            </div>
          </div>

          {showPrediction && prediction && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{
                background: 'var(--color-success)',
                color: 'white',
                padding: 'var(--spacing-md)',
                borderRadius: 'var(--spacing-sm)',
                marginBottom: 'var(--spacing-md)'
              }}
            >
              <div style={{ fontSize: '16px', fontWeight: 'bold' }}>
                预测结果
              </div>
              <div style={{ fontSize: '14px' }}>
                气温 {selectedTemp}°C 时，预计销量约 {prediction} 杯
              </div>
            </motion.div>
          )}

          <div style={{ 
            display: 'flex', 
            gap: 'var(--spacing-sm)', 
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button
              className="button button-secondary"
              onClick={makePrediction}
              disabled={showPrediction}
            >
              预测销量
            </button>
            <button
              className="button"
              onClick={() => handleCardComplete(0)}
              disabled={!showPrediction || completedCards[0]}
            >
              {completedCards[0] ? '已完成 ✓' : '我学会预测了'}
            </button>
          </div>
        </div>
      </Card>
    );
  };

  const Card5_2: React.FC = () => {
    const [studyHours, setStudyHours] = useState(4);
    const [actualScore, setActualScore] = useState<number | null>(null);
    const [showComparison, setShowComparison] = useState(false);

    // Study time vs exam score data
    const studyData = [
      { x: 1, y: 62, id: "study-1" },
      { x: 2, y: 68, id: "study-2" },
      { x: 3, y: 74, id: "study-3" },
      { x: 4, y: 79, id: "study-4" },
      { x: 5, y: 85, id: "study-5" },
      { x: 6, y: 88, id: "study-6" },
      { x: 7, y: 93, id: "study-7" }
    ];

    const regression = calculateLinearRegression(studyData);
    const predictedScore = regression.slope * studyHours + regression.intercept;

    const compareResults = () => {
      // Simulate actual score with some randomness around prediction
      const variation = (Math.random() - 0.5) * 10; // ±5 points variation
      const simulated = Math.max(0, Math.min(100, Math.round(predictedScore + variation)));
      setActualScore(simulated);
      setShowComparison(true);
    };

    const scaleX = (x: number) => 50 + ((x - 1) / 6) * 200;
    const scaleY = (y: number) => 150 - ((y - 60) / 35) * 100;

    const accuracy = actualScore ? Math.abs(predictedScore - actualScore) : 0;

    return (
      <Card
        title="5.2 学习时间与考试成绩"
        description="预测考试成绩的准确性"
        isCompleted={completedCards[1]}
        isActive={activeCard === 1}
      >
        <div style={{ width: '100%', textAlign: 'center' }}>
          <p className="caption mb-md">
            根据每日学习时间预测考试成绩，并与实际成绩对比
          </p>
          
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 'var(--spacing-md)' }}>
            <svg width="300" height="200" style={{ background: 'var(--color-bg-secondary)', borderRadius: '8px' }}>
              {/* Grid */}
              <rect x="30" y="30" width="240" height="140" fill="url(#grid5-1)" />

              {/* Axes */}
              <line x1="50" y1="150" x2="250" y2="150" stroke="var(--color-text-primary)" strokeWidth="2" />
              <line x1="50" y1="50" x2="50" y2="150" stroke="var(--color-text-primary)" strokeWidth="2" />

              {/* Y-axis labels */}
              {[60, 70, 80, 90].map(value => (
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

              {/* Regression line */}
              <line
                x1={scaleX(1)}
                y1={scaleY(regression.slope * 1 + regression.intercept)}
                x2={scaleX(7)}
                y2={scaleY(regression.slope * 7 + regression.intercept)}
                stroke="var(--color-accent)"
                strokeWidth="3"
              />

              {/* Historical data points */}
              {studyData.map((point, index) => (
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

              {/* Predicted point */}
              <circle
                cx={scaleX(studyHours)}
                cy={scaleY(predictedScore)}
                r="5"
                fill="var(--color-accent)"
                stroke="white"
                strokeWidth="2"
              />

              {/* Actual score point */}
              {showComparison && actualScore && (
                <circle
                  cx={scaleX(studyHours)}
                  cy={scaleY(actualScore)}
                  r="5"
                  fill="var(--color-success)"
                  stroke="white"
                  strokeWidth="2"
                />
              )}

              {/* Comparison line */}
              {showComparison && actualScore && (
                <line
                  x1={scaleX(studyHours)}
                  y1={scaleY(predictedScore)}
                  x2={scaleX(studyHours)}
                  y2={scaleY(actualScore)}
                  stroke="var(--color-error)"
                  strokeWidth="2"
                />
              )}

              {/* Axis labels */}
              <text x="150" y="185" textAnchor="middle" fontSize="12" fill="var(--color-text-primary)">
                每日学习时间 (小时)
              </text>
              <text x="25" y="100" textAnchor="middle" fontSize="12" fill="var(--color-text-primary)" transform="rotate(-90, 25, 100)">
                考试成绩 (分)
              </text>
            </svg>
          </div>

          <div style={{ marginBottom: 'var(--spacing-md)' }}>
            <label style={{ fontSize: '14px', display: 'block', marginBottom: '8px' }}>
              你的每日学习时间: {studyHours} 小时
            </label>
            <input
              type="range"
              min="1"
              max="7"
              step="0.5"
              value={studyHours}
              onChange={(e) => {
                setStudyHours(parseFloat(e.target.value));
                setShowComparison(false);
                setActualScore(null);
              }}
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
              <strong>预测成绩:</strong> {predictedScore.toFixed(1)} 分
            </div>
            {showComparison && actualScore && (
              <>
                <div style={{ marginBottom: '8px' }}>
                  <strong>实际成绩:</strong> {actualScore} 分
                </div>
                <div style={{ 
                  color: accuracy < 5 ? 'var(--color-success)' : 
                        accuracy < 10 ? 'var(--color-accent)' : 'var(--color-error)'
                }}>
                  预测误差: {accuracy.toFixed(1)} 分
                </div>
              </>
            )}
          </div>

          {!showComparison ? (
            <button
              className="button"
              onClick={compareResults}
            >
              查看实际考试结果
            </button>
          ) : (
            <div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  background: accuracy < 5 ? 'var(--color-success)' : 
                            accuracy < 10 ? 'var(--color-accent)' : 'var(--color-error)',
                  color: 'white',
                  padding: 'var(--spacing-md)',
                  borderRadius: 'var(--spacing-sm)',
                  marginBottom: 'var(--spacing-md)'
                }}
              >
                <div style={{ fontWeight: 'bold' }}>
                  {accuracy < 5 ? '🎯 预测很准确！' : 
                   accuracy < 10 ? '👍 预测较准确' : '🤔 预测误差较大'}
                </div>
                <div style={{ fontSize: '13px' }}>
                  {accuracy < 5 ? '线性回归模型在这个数据集上表现很好' :
                   accuracy < 10 ? '模型有一定的预测能力，但还有改进空间' :
                   '实际情况可能受到其他因素影响'}
                </div>
              </motion.div>
              
              <button
                className="button"
                onClick={() => handleCardComplete(1)}
                disabled={completedCards[1]}
              >
                {completedCards[1] ? '已完成 ✓' : '我理解了预测的局限性'}
              </button>
            </div>
          )}
        </div>
      </Card>
    );
  };

  const Card5_3: React.FC = () => {
    const [customData, setCustomData] = useState<Array<{x: number, y: number, id: string}>>([]);
    const [newX, setNewX] = useState('');
    const [newY, setNewY] = useState('');
    const [modelName, setModelName] = useState('我的预测模型');
    const [predictionX, setPredictionX] = useState('');
    const [predictionResult, setPredictionResult] = useState<number | null>(null);

    const addDataPoint = () => {
      const x = parseFloat(newX);
      const y = parseFloat(newY);
      if (!isNaN(x) && !isNaN(y)) {
        setCustomData(prev => [...prev, { x, y, id: `custom-${prev.length}` }]);
        setNewX('');
        setNewY('');
      }
    };

    const clearData = () => {
      setCustomData([]);
      setPredictionResult(null);
    };

    const makePrediction = () => {
      const x = parseFloat(predictionX);
      if (!isNaN(x) && customData.length >= 2) {
        const regression = calculateLinearRegression(customData);
        const predicted = regression.slope * x + regression.intercept;
        setPredictionResult(predicted);
      }
    };

    const regression = customData.length >= 2 ? calculateLinearRegression(customData) : null;

    const scaleX = (x: number) => {
      if (customData.length === 0) return 50 + (x / 10) * 200; // Default scale
      const maxX = Math.max(...customData.map(d => d.x));
      const minX = Math.min(...customData.map(d => d.x));
      const range = maxX - minX || 1;
      return 50 + ((x - minX) / range) * 200;
    };

    const scaleY = (y: number) => {
      if (customData.length === 0) return 150 - (y / 10) * 100; // Default scale
      const maxY = Math.max(...customData.map(d => d.y));
      const minY = Math.min(...customData.map(d => d.y));
      const range = maxY - minY || 1;
      return 150 - ((y - minY) / range) * 100;
    };

    return (
      <Card
        title="5.3 创建你的预测模型"
        description="建立属于你的线性回归模型"
        isCompleted={completedCards[2]}
        isActive={activeCard === 2}
      >
        <div style={{ width: '100%' }}>
          <p className="caption mb-md text-center">
            收集数据，建立模型，做出预测
          </p>
          
          <div style={{ marginBottom: 'var(--spacing-md)' }}>
            <input
              type="text"
              value={modelName}
              onChange={(e) => setModelName(e.target.value)}
              placeholder="给你的模型命名"
              style={{
                width: '100%',
                padding: '8px',
                borderRadius: '6px',
                border: '1px solid var(--color-bg-tertiary)',
                fontSize: '14px',
                textAlign: 'center',
                fontWeight: 'bold'
              }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 'var(--spacing-md)' }}>
            <svg width="280" height="180" style={{ background: 'var(--color-bg-secondary)', borderRadius: '8px' }}>
              {/* Grid */}
              <rect x="30" y="30" width="220" height="120" fill="url(#grid5-1)" />

              {/* Axes */}
              <line x1="50" y1="150" x2="250" y2="150" stroke="var(--color-text-primary)" strokeWidth="2" />
              <line x1="50" y1="50" x2="50" y2="150" stroke="var(--color-text-primary)" strokeWidth="2" />

              {/* Regression line */}
              {regression && customData.length >= 2 && (
                <line
                  x1={scaleX(Math.min(...customData.map(d => d.x)))}
                  y1={scaleY(regression.slope * Math.min(...customData.map(d => d.x)) + regression.intercept)}
                  x2={scaleX(Math.max(...customData.map(d => d.x)))}
                  y2={scaleY(regression.slope * Math.max(...customData.map(d => d.x)) + regression.intercept)}
                  stroke="var(--color-accent)"
                  strokeWidth="3"
                />
              )}

              {/* Data points */}
              {customData.map((point, index) => (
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

              {/* Prediction point */}
              {predictionResult !== null && !isNaN(parseFloat(predictionX)) && (
                <circle
                  cx={scaleX(parseFloat(predictionX))}
                  cy={scaleY(predictionResult)}
                  r="6"
                  fill="var(--color-success)"
                  stroke="white"
                  strokeWidth="3"
                />
              )}

              {/* Labels */}
              <text x="150" y="175" textAnchor="middle" fontSize="12" fill="var(--color-text-primary)">
                x 变量
              </text>
              <text x="25" y="100" textAnchor="middle" fontSize="12" fill="var(--color-text-primary)" transform="rotate(-90, 25, 100)">
                y 变量
              </text>
            </svg>
          </div>

          {/* Data input */}
          <div style={{ 
            background: 'var(--color-bg-secondary)',
            padding: 'var(--spacing-md)',
            borderRadius: 'var(--spacing-sm)',
            marginBottom: 'var(--spacing-md)'
          }}>
            <h4 style={{ fontSize: '14px', marginBottom: 'var(--spacing-sm)' }}>添加数据点</h4>
            <div style={{ display: 'flex', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-sm)' }}>
              <input
                type="number"
                value={newX}
                onChange={(e) => setNewX(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addDataPoint()}
                placeholder="x值"
                style={{
                  flex: 1,
                  padding: '6px',
                  borderRadius: '4px',
                  border: '1px solid var(--color-bg-tertiary)',
                  fontSize: '12px'
                }}
              />
              <input
                type="number"
                value={newY}
                onChange={(e) => setNewY(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addDataPoint()}
                placeholder="y值"
                style={{
                  flex: 1,
                  padding: '6px',
                  borderRadius: '4px',
                  border: '1px solid var(--color-bg-tertiary)',
                  fontSize: '12px'
                }}
              />
              <button
                className="button button-secondary"
                onClick={addDataPoint}
                disabled={newX.trim() === '' || newY.trim() === '' || isNaN(parseFloat(newX)) || isNaN(parseFloat(newY))}
                style={{ fontSize: '12px', padding: '6px 12px' }}
              >
                添加
              </button>
            </div>
            <div style={{ fontSize: '12px', opacity: 0.7 }}>
              已有 {customData.length} 个数据点 {customData.length < 2 && '(至少需要2个点才能建立模型)'}
            </div>
            {customData.length === 0 && (
              <div style={{ marginTop: 'var(--spacing-sm)' }}>
                <button
                  className="button button-secondary"
                  onClick={() => {
                    setCustomData([
                      { x: 1, y: 2, id: 'sample-1' },
                      { x: 2, y: 4, id: 'sample-2' },
                      { x: 3, y: 6, id: 'sample-3' }
                    ]);
                  }}
                  style={{ fontSize: '11px', padding: '4px 8px' }}
                >
                  添加示例数据
                </button>
              </div>
            )}
          </div>

          {/* Model info */}
          {regression && (
            <div style={{ 
              background: 'var(--color-bg-secondary)',
              padding: 'var(--spacing-md)',
              borderRadius: 'var(--spacing-sm)',
              marginBottom: 'var(--spacing-md)',
              fontSize: '14px'
            }}>
              <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>{modelName}</div>
              <div style={{ marginBottom: '4px' }}>
                <strong>方程:</strong> y = {regression.slope.toFixed(2)}x + {regression.intercept.toFixed(2)}
              </div>
              <div style={{ fontSize: '12px', opacity: 0.8 }}>
                相关系数 R² = {regression.rSquared.toFixed(3)}
              </div>
            </div>
          )}

          {/* Prediction */}
          {regression && (
            <div style={{ 
              background: 'var(--color-bg-tertiary)',
              padding: 'var(--spacing-md)',
              borderRadius: 'var(--spacing-sm)',
              marginBottom: 'var(--spacing-md)'
            }}>
              <h4 style={{ fontSize: '14px', marginBottom: 'var(--spacing-sm)' }}>使用模型预测</h4>
              <div style={{ display: 'flex', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-sm)' }}>
                <input
                  type="number"
                  value={predictionX}
                  onChange={(e) => setPredictionX(e.target.value)}
                  placeholder="输入x值进行预测"
                  style={{
                    flex: 1,
                    padding: '6px',
                    borderRadius: '4px',
                    border: '1px solid var(--color-bg-tertiary)',
                    fontSize: '12px'
                  }}
                />
                <button
                  className="button button-secondary"
                  onClick={makePrediction}
                  disabled={!predictionX}
                  style={{ fontSize: '12px', padding: '6px 12px' }}
                >
                  预测
                </button>
              </div>
              {predictionResult !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ fontSize: '12px', color: 'var(--color-success)' }}
                >
                  预测结果: y = {predictionResult.toFixed(2)}
                </motion.div>
              )}
            </div>
          )}

          <div style={{ 
            display: 'flex', 
            gap: 'var(--spacing-sm)', 
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button
              className="button button-secondary"
              onClick={clearData}
              disabled={customData.length === 0}
            >
              清空数据
            </button>
            <button
              className="button"
              onClick={() => handleCardComplete(2)}
              disabled={customData.length < 3 || !regression || completedCards[2]}
            >
              {completedCards[2] ? '已完成 ✓' : 
               customData.length < 3 ? '需要至少3个数据点' : '我创建了预测模型'}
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
        <h2 className="title-section text-center mb-lg">第五章：实际应用</h2>
        <p className="text-center caption mb-xxl">将线性回归应用到现实问题中</p>

        <div className="grid grid-3">
          <Card5_1 />
          <Card5_2 />
          <Card5_3 />
        </div>

        {completedCards.every(Boolean) && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center mt-xl"
            style={{
              background: 'linear-gradient(135deg, var(--color-success), var(--color-accent))',
              color: 'white',
              padding: 'var(--spacing-xl)',
              borderRadius: 'var(--card-radius)',
              margin: 'var(--spacing-xl) auto',
              maxWidth: '500px'
            }}
          >
            <h3>🎉 恭喜完成全部课程！</h3>
            <p>你已经掌握了线性回归的理论和实践，可以应用到各种现实问题中了！</p>
            <div style={{ 
              marginTop: 'var(--spacing-md)', 
              padding: 'var(--spacing-md)',
              background: 'rgba(255,255,255,0.1)',
              borderRadius: 'var(--spacing-sm)',
              fontSize: '14px'
            }}>
              <strong>你学会了：</strong><br />
              • 识别线性关系<br />
              • 理解回归原理<br />
              • 动手实践操作<br />
              • 深入理解概念<br />
              • 解决实际问题
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default Chapter5;