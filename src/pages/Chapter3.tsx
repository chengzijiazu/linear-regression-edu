import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import InteractiveChart from '../components/InteractiveChart';
import { sampleDatasets } from '../data/sampleDatasets';
import { calculateLinearRegression } from '../utils/mathUtils';

interface Chapter3Props {
  onComplete: () => void;
}

const Chapter3: React.FC<Chapter3Props> = ({ onComplete }) => {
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

  const Card3_1: React.FC = () => {
    const [data, setData] = useState<any[]>([]);
    const [hasEnoughData, setHasEnoughData] = useState(false);

    const handleDataChange = (newData: any[]) => {
      setData(newData);
      setHasEnoughData(newData.length >= 5);
    };

    const clearData = () => {
      setData([]);
      setHasEnoughData(false);
    };

    const regression = data.length >= 2 ? calculateLinearRegression(data) : null;

    return (
      <Card
        title="3.1 绘制你的数据"
        description="创建属于你自己的数据集"
        isCompleted={completedCards[0]}
        isActive={activeCard === 0}
      >
        <div style={{ width: '100%', textAlign: 'center' }}>
          <p className="caption mb-md">
            点击图表添加数据点，双击删除点，拖动可以移动位置
          </p>
          
          <InteractiveChart
            width={280}
            height={180}
            initialData={data}
            showRegressionLine={hasEnoughData}
            onDataChange={handleDataChange}
          />

          {regression && hasEnoughData && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                marginTop: 'var(--spacing-md)',
                padding: 'var(--spacing-sm)',
                background: 'var(--color-bg-secondary)',
                borderRadius: 'var(--spacing-sm)',
                fontSize: '14px'
              }}
            >
              <div style={{ marginBottom: '4px' }}>
                <strong>你的回归方程：</strong>
              </div>
              <div style={{ color: 'var(--color-accent)' }}>
                y = {regression.slope.toFixed(2)}x + {regression.intercept.toFixed(2)}
              </div>
              <div style={{ marginTop: '4px', fontSize: '12px', opacity: 0.7 }}>
                相关系数 R² = {regression.rSquared.toFixed(3)}
              </div>
            </motion.div>
          )}

          <div style={{ 
            display: 'flex', 
            gap: 'var(--spacing-sm)', 
            justifyContent: 'center',
            marginTop: 'var(--spacing-md)'
          }}>
            <button
              className="button button-secondary"
              onClick={clearData}
              disabled={data.length === 0}
            >
              清空数据
            </button>
            <button
              className="button"
              onClick={() => handleCardComplete(0)}
              disabled={!hasEnoughData || completedCards[0]}
            >
              {completedCards[0] ? '已完成 ✓' : hasEnoughData ? '我创建了数据集' : '需要至少5个点'}
            </button>
          </div>

          {data.length > 0 && data.length < 5 && (
            <p className="caption mt-sm">
              还需要 {5 - data.length} 个数据点来完成任务
            </p>
          )}
        </div>
      </Card>
    );
  };

  const Card3_2: React.FC = () => {
    const [selectedX, setSelectedX] = useState(5);
    const [userPrediction, setUserPrediction] = useState<number | null>(null);
    const [showAnswer, setShowAnswer] = useState(false);
    const [score, setScore] = useState(0);
    const [attempts, setAttempts] = useState(0);

    // Use a fixed dataset for consistency
    const gameData = [
      { x: 1, y: 3.2, id: 'game-1' },
      { x: 2, y: 4.8, id: 'game-2' },
      { x: 3, y: 6.1, id: 'game-3' },
      { x: 4, y: 7.9, id: 'game-4' },
      { x: 6, y: 10.5, id: 'game-5' },
      { x: 7, y: 12.1, id: 'game-6' },
      { x: 8, y: 13.8, id: 'game-7' }
    ];

    const regression = calculateLinearRegression(gameData);
    const correctAnswer = regression.slope * selectedX + regression.intercept;

    const handlePredict = () => {
      if (userPrediction === null) return;
      
      const error = Math.abs(userPrediction - correctAnswer);
      const accuracy = Math.max(0, 100 - (error / correctAnswer) * 100);
      
      setScore(score + accuracy);
      setAttempts(attempts + 1);
      setShowAnswer(true);
    };

    const resetGame = () => {
      setSelectedX(Math.floor(Math.random() * 5) + 3);
      setUserPrediction(null);
      setShowAnswer(false);
    };

    const averageScore = attempts > 0 ? score / attempts : 0;

    return (
      <Card
        title="3.2 预测游戏"
        description="根据回归线预测新数据"
        isCompleted={completedCards[1]}
        isActive={activeCard === 1}
      >
        <div style={{ width: '100%', textAlign: 'center' }}>
          <p className="caption mb-md">
            根据数据趋势，预测 x = {selectedX} 时 y 的值
          </p>
          
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 'var(--spacing-md)' }}>
            <svg width="280" height="180" style={{ background: 'var(--color-bg-secondary)', borderRadius: '8px' }}>
              {/* Grid */}
              <defs>
                <pattern id="grid3-2" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e0e0e0" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect x="30" y="30" width="220" height="120" fill="url(#grid3-2)" />

              {/* Axes */}
              <line x1="30" y1="150" x2="250" y2="150" stroke="var(--color-text-primary)" strokeWidth="2" />
              <line x1="30" y1="30" x2="30" y2="150" stroke="var(--color-text-primary)" strokeWidth="2" />

              {/* Data points */}
              {gameData.map((point, index) => {
                const x = 30 + (point.x / 10) * 220;
                const y = 150 - (point.y / 15) * 120;
                return (
                  <circle
                    key={index}
                    cx={x}
                    cy={y}
                    r="4"
                    fill="var(--color-data-point)"
                    stroke="white"
                    strokeWidth="2"
                  />
                );
              })}

              {/* Regression line */}
              <line
                x1="30"
                y1={150 - (regression.intercept / 15) * 120}
                x2="250"
                y2={150 - ((regression.slope * 10 + regression.intercept) / 15) * 120}
                stroke="var(--color-accent)"
                strokeWidth="3"
              />

              {/* Prediction point */}
              <circle
                cx={30 + (selectedX / 10) * 220}
                cy={150 - (correctAnswer / 15) * 120}
                r="6"
                fill={showAnswer ? "var(--color-success)" : "transparent"}
                stroke={showAnswer ? "white" : "var(--color-error)"}
                strokeWidth="3"
                strokeDasharray={showAnswer ? "0" : "5,5"}
              />

              {/* Prediction line */}
              <line
                x1={30 + (selectedX / 10) * 220}
                y1="150"
                x2={30 + (selectedX / 10) * 220}
                y2={150 - (correctAnswer / 15) * 120}
                stroke="var(--color-error)"
                strokeWidth="2"
                strokeDasharray="3,3"
                opacity={showAnswer ? 1 : 0.5}
              />

              {/* X label */}
              <text
                x={30 + (selectedX / 10) * 220}
                y="168"
                textAnchor="middle"
                fontSize="12"
                fill="var(--color-accent)"
              >
                x = {selectedX}
              </text>
            </svg>
          </div>

          <div style={{ marginBottom: 'var(--spacing-md)' }}>
            <input
              type="number"
              value={userPrediction || ''}
              onChange={(e) => setUserPrediction(parseFloat(e.target.value) || null)}
              placeholder="输入你的预测值"
              disabled={showAnswer}
              style={{
                padding: '8px 12px',
                borderRadius: '6px',
                border: '1px solid var(--color-bg-tertiary)',
                fontSize: '16px',
                width: '150px',
                textAlign: 'center'
              }}
            />
          </div>

          {showAnswer ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{
                background: Math.abs((userPrediction || 0) - correctAnswer) < 1 
                  ? 'var(--color-success)' 
                  : 'var(--color-error)',
                color: 'white',
                padding: 'var(--spacing-md)',
                borderRadius: 'var(--spacing-sm)',
                marginBottom: 'var(--spacing-md)'
              }}
            >
              <div>你的预测: {userPrediction?.toFixed(2)}</div>
              <div>正确答案: {correctAnswer.toFixed(2)}</div>
              <div>误差: {Math.abs((userPrediction || 0) - correctAnswer).toFixed(2)}</div>
            </motion.div>
          ) : null}

          <div style={{ 
            display: 'flex', 
            gap: 'var(--spacing-sm)', 
            justifyContent: 'center',
            marginBottom: 'var(--spacing-md)'
          }}>
            {!showAnswer ? (
              <button
                className="button"
                onClick={handlePredict}
                disabled={userPrediction === null}
              >
                提交预测
              </button>
            ) : (
              <button
                className="button button-secondary"
                onClick={resetGame}
              >
                再试一次
              </button>
            )}
          </div>

          {attempts > 0 && (
            <div style={{ marginBottom: 'var(--spacing-md)', fontSize: '14px' }}>
              <p>平均准确率: {averageScore.toFixed(1)}%</p>
              <p>尝试次数: {attempts}</p>
            </div>
          )}

          <button
            className="button"
            onClick={() => handleCardComplete(1)}
            disabled={attempts < 3 || completedCards[1]}
          >
            {completedCards[1] ? '已完成 ✓' : attempts >= 3 ? '我会预测了' : `需要${3 - attempts}次尝试`}
          </button>
        </div>
      </Card>
    );
  };

  const Card3_3: React.FC = () => {
    const [selectedDataset, setSelectedDataset] = useState(sampleDatasets[0]);
    // Initialize with better default values that are closer to optimal
    const [userFitSlope, setUserFitSlope] = useState(() => {
      const regression = calculateLinearRegression(sampleDatasets[0].data);
      return Math.round(regression.slope * 2) / 2; // Round to nearest 0.5
    });
    const [userFitIntercept, setUserFitIntercept] = useState(() => {
      const regression = calculateLinearRegression(sampleDatasets[0].data);
      return Math.round(regression.intercept * 2) / 2; // Round to nearest 0.5
    });
    const [showOptimal, setShowOptimal] = useState(false);
    const [challengeComplete, setChallengeComplete] = useState(false);

    const optimalRegression = calculateLinearRegression(selectedDataset.data);
    
    const calculateAccuracy = () => {
      // Calculate user's mean squared error
      const userMSE = selectedDataset.data.reduce((sum, point) => {
        const predicted = userFitSlope * point.x + userFitIntercept;
        return sum + Math.pow(point.y - predicted, 2);
      }, 0) / selectedDataset.data.length;
      
      // Note: optimalMSE would be used for comparison but R² calculation is more intuitive
      
      // Calculate data variance for normalization
      const meanY = selectedDataset.data.reduce((sum, point) => sum + point.y, 0) / selectedDataset.data.length;
      const variance = selectedDataset.data.reduce((sum, point) => sum + Math.pow(point.y - meanY, 2), 0) / selectedDataset.data.length;
      
      // Avoid division by zero
      if (variance === 0) return 100;
      
      // Calculate R² for user's fit
      const userRSquared = Math.max(0, 1 - (userMSE / variance));
      
      // Convert R² to percentage (0-100)
      return Math.min(100, userRSquared * 100);
    };

    const accuracy = calculateAccuracy();

    const handleDatasetChange = (datasetIndex: number) => {
      const newDataset = sampleDatasets[datasetIndex];
      setSelectedDataset(newDataset);
      
      // Set better initial values closer to optimal
      const regression = calculateLinearRegression(newDataset.data);
      setUserFitSlope(Math.round(regression.slope * 2) / 2); // Round to nearest 0.5
      setUserFitIntercept(Math.round(regression.intercept * 2) / 2); // Round to nearest 0.5
      
      setShowOptimal(false);
      setChallengeComplete(false);
    };

    const handleShowOptimal = () => {
      setShowOptimal(true);
      if (accuracy > 80) {
        setChallengeComplete(true);
      }
    };

    const scaleX = (x: number) => 30 + ((x - Math.min(...selectedDataset.data.map(d => d.x))) / 
      (Math.max(...selectedDataset.data.map(d => d.x)) - Math.min(...selectedDataset.data.map(d => d.x)))) * 220;
    const scaleY = (y: number) => 150 - ((y - Math.min(...selectedDataset.data.map(d => d.y))) / 
      (Math.max(...selectedDataset.data.map(d => d.y)) - Math.min(...selectedDataset.data.map(d => d.y)))) * 120;

    return (
      <Card
        title="3.3 真实数据挑战"
        description="使用真实数据集练习"
        isCompleted={completedCards[2]}
        isActive={activeCard === 2}
      >
        <div style={{ width: '100%' }}>
          <div style={{ marginBottom: 'var(--spacing-md)' }}>
            <select
              value={selectedDataset.name}
              onChange={(e) => {
                const index = sampleDatasets.findIndex(d => d.name === e.target.value);
                handleDatasetChange(index);
              }}
              style={{
                width: '100%',
                padding: '8px',
                borderRadius: '6px',
                border: '1px solid var(--color-bg-tertiary)'
              }}
            >
              {sampleDatasets.map(dataset => (
                <option key={dataset.name} value={dataset.name}>
                  {dataset.name}
                </option>
              ))}
            </select>
            <p className="caption mt-sm">{selectedDataset.description}</p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 'var(--spacing-md)' }}>
            <svg width="280" height="180" style={{ background: 'var(--color-bg-secondary)', borderRadius: '8px' }}>
              {/* Grid */}
              <rect x="30" y="30" width="220" height="120" fill="url(#grid3-2)" />

              {/* Axes */}
              <line x1="30" y1="150" x2="250" y2="150" stroke="var(--color-text-primary)" strokeWidth="2" />
              <line x1="30" y1="30" x2="30" y2="150" stroke="var(--color-text-primary)" strokeWidth="2" />

              {/* User's line */}
              <line
                x1="30"
                y1={scaleY(userFitSlope * Math.min(...selectedDataset.data.map(d => d.x)) + userFitIntercept)}
                x2="250"
                y2={scaleY(userFitSlope * Math.max(...selectedDataset.data.map(d => d.x)) + userFitIntercept)}
                stroke="var(--color-error)"
                strokeWidth="3"
                strokeDasharray="5,5"
              />

              {/* Optimal line */}
              {showOptimal && (
                <line
                  x1="30"
                  y1={scaleY(optimalRegression.slope * Math.min(...selectedDataset.data.map(d => d.x)) + optimalRegression.intercept)}
                  x2="250"
                  y2={scaleY(optimalRegression.slope * Math.max(...selectedDataset.data.map(d => d.x)) + optimalRegression.intercept)}
                  stroke="var(--color-success)"
                  strokeWidth="3"
                />
              )}

              {/* Data points */}
              {selectedDataset.data.map((point, index) => (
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

              {/* Labels */}
              <text x="140" y="175" textAnchor="middle" fontSize="12" fill="var(--color-text-primary)">
                {selectedDataset.xLabel}
              </text>
              <text x="15" y="95" textAnchor="middle" fontSize="12" fill="var(--color-text-primary)" transform="rotate(-90, 15, 95)">
                {selectedDataset.yLabel}
              </text>
            </svg>
          </div>

          <div style={{ marginBottom: 'var(--spacing-md)' }}>
            <div style={{ marginBottom: 'var(--spacing-sm)' }}>
              <label style={{ fontSize: '14px', display: 'block', marginBottom: '4px' }}>
                斜率: {userFitSlope.toFixed(2)}
              </label>
              <input
                type="range"
                min="-2"
                max="8"
                step="0.05"
                value={userFitSlope}
                onChange={(e) => setUserFitSlope(parseFloat(e.target.value))}
                style={{ width: '100%' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '14px', display: 'block', marginBottom: '4px' }}>
                截距: {userFitIntercept.toFixed(2)}
              </label>
              <input
                type="range"
                min="-50"
                max="100"
                step="0.25"
                value={userFitIntercept}
                onChange={(e) => setUserFitIntercept(parseFloat(e.target.value))}
                style={{ width: '100%' }}
              />
            </div>
          </div>

          <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-md)' }}>
            <p style={{ fontSize: '16px', marginBottom: '8px' }}>
              拟合准确度: <span style={{ 
                color: accuracy > 80 ? 'var(--color-success)' : accuracy > 60 ? 'var(--color-accent)' : 'var(--color-error)',
                fontWeight: 'bold'
              }}>
                {accuracy.toFixed(1)}%
              </span>
            </p>
            {showOptimal && (
              <p style={{ fontSize: '14px', color: 'var(--color-success)' }}>
                最优方程: y = {optimalRegression.slope.toFixed(2)}x + {optimalRegression.intercept.toFixed(2)}
              </p>
            )}
          </div>

          <div style={{ 
            display: 'flex', 
            gap: 'var(--spacing-sm)', 
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button
              className="button button-secondary"
              onClick={handleShowOptimal}
              disabled={showOptimal}
            >
              显示最佳拟合
            </button>
            <button
              className="button"
              onClick={() => handleCardComplete(2)}
              disabled={!challengeComplete || completedCards[2]}
            >
              {completedCards[2] ? '已完成 ✓' : challengeComplete ? '挑战完成' : '准确度需>80%'}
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
        <h2 className="title-section text-center mb-lg">第三章：动手实践</h2>
        <p className="text-center caption mb-xxl">通过实际操作加深理解</p>

        <div className="grid grid-3">
          <Card3_1 />
          <Card3_2 />
          <Card3_3 />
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
            <h3>🎉 恭喜完成第三章！</h3>
            <p>你已经掌握了实际操作技能，可以进入更深入的学习了！</p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default Chapter3;