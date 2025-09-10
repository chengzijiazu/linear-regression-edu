export interface DataPoint {
  x: number;
  y: number;
  id?: string;
}

export interface RegressionResult {
  slope: number;
  intercept: number;
  rSquared: number;
}

export const calculateLinearRegression = (points: DataPoint[]): RegressionResult => {
  if (points.length < 2) {
    return { slope: 0, intercept: 0, rSquared: 0 };
  }

  const n = points.length;
  const sumX = points.reduce((sum, p) => sum + p.x, 0);
  const sumY = points.reduce((sum, p) => sum + p.y, 0);
  const sumXY = points.reduce((sum, p) => sum + p.x * p.y, 0);
  const sumXX = points.reduce((sum, p) => sum + p.x * p.x, 0);
  const sumYY = points.reduce((sum, p) => sum + p.y * p.y, 0);

  const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;

  // Calculate R-squared
  const meanY = sumY / n;
  const ssTotal = points.reduce((sum, p) => sum + Math.pow(p.y - meanY, 2), 0);
  const ssResidual = points.reduce((sum, p) => {
    const predicted = slope * p.x + intercept;
    return sum + Math.pow(p.y - predicted, 2);
  }, 0);
  
  const rSquared = ssTotal === 0 ? 1 : 1 - (ssResidual / ssTotal);

  return { slope, intercept, rSquared };
};

export const generateSampleData = (type: 'positive' | 'negative' | 'scattered', count: number = 8): DataPoint[] => {
  const data: DataPoint[] = [];
  
  for (let i = 0; i < count; i++) {
    const x = (i + 1) * (10 / count);
    let y: number;
    
    switch (type) {
      case 'positive':
        y = x * 0.8 + 2 + (Math.random() - 0.5) * 2;
        break;
      case 'negative':
        y = -x * 0.6 + 8 + (Math.random() - 0.5) * 2;
        break;
      case 'scattered':
        y = Math.random() * 10;
        break;
    }
    
    data.push({
      x: Math.round(x * 10) / 10,
      y: Math.max(0, Math.min(10, Math.round(y * 10) / 10)),
      id: `sample-${i}`
    });
  }
  
  return data;
};

export const formatNumber = (num: number, decimals: number = 2): string => {
  return Number(num.toFixed(decimals)).toString();
};