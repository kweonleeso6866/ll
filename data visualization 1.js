import React, { useState, useEffect, useRef } from 'react';
import { Scatter } from 'recharts';
import { ScatterChart, XAxis, YAxis, ZAxis, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

const ClusterVisualization = () => {
  const [data, setData] = useState([]);
  const [hoveredCluster, setHoveredCluster] = useState(null);
  
  // 샘플 데이터 생성 (실제 데이터로 교체 예정)
  useEffect(() => {
    const generateClusterData = () => {
      const clusters = [
        { id: 0, center: [-35, -15], count: 400, color: '#1e3a8a' },
        { id: 1, center: [-25, 25], count: 350, color: '#1e40af' },
        { id: 2, center: [-10, -25], count: 300, color: '#2563eb' },
        { id: 3, center: [-15, 25], count: 450, color: '#0891b2' },
        { id: 4, center: [0, 0], count: 500, color: '#7c2d12' },
        { id: 5, center: [10, 35], count: 600, color: '#1e3a5f' },
        { id: 6, center: [0, -25], count: 400, color: '#422006' },
        { id: 7, center: [10, -15], count: 350, color: '#134e4a' },
        { id: 8, center: [25, 15], count: 400, color: '#365314' },
        { id: 9, center: [30, 30], count: 450, color: '#4d7c0f' },
        { id: 10, center: [-5, -35], count: 300, color: '#92400e' },
      ];
      
      const allPoints = [];
      clusters.forEach(cluster => {
        for (let i = 0; i < cluster.count; i++) {
          const angle = Math.random() * 2 * Math.PI;
          const radius = Math.random() * 8 + Math.random() * 4;
          const x = cluster.center[0] + Math.cos(angle) * radius;
          const y = cluster.center[1] + Math.sin(angle) * radius;
          
          allPoints.push({
            x: x,
            y: y,
            cluster: cluster.id,
            color: cluster.color,
            value: cluster.id
          });
        }
      });
      
      setData(allPoints);
    };
    
    generateClusterData();
  }, []);

  const CustomDot = (props) => {
    const { cx, cy, payload } = props;
    const isHovered = hoveredCluster !== null && payload.cluster === hoveredCluster;
    
    return (
      <circle
        cx={cx}
        cy={cy}
        r={isHovered ? 4 : 2.5}
        fill={payload.color}
        fillOpacity={isHovered ? 1 : 0.7}
        stroke={isHovered ? '#ffffff' : 'none'}
        strokeWidth={isHovered ? 1 : 0}
        onMouseEnter={() => setHoveredCluster(payload.cluster)}
        onMouseLeave={() => setHoveredCluster(null)}
      />
    );
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white px-3 py-2 rounded shadow-lg border border-gray-200">
          <p className="text-sm font-medium">클러스터 {payload[0].payload.cluster}</p>
          <p className="text-xs text-gray-600">
            X: {payload[0].payload.x.toFixed(2)}, Y: {payload[0].payload.y.toFixed(2)}
          </p>
        </div>
      );
    }
    return null;
  };

  const clusterStats = data.reduce((acc, point) => {
    acc[point.cluster] = (acc[point.cluster] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="w-full h-screen bg-white p-6">
      <div className="max-w-7xl mx-auto h-full flex flex-col">
        <div className="mb-4">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">클러스터 시각화</h1>
          <p className="text-sm text-gray-600">
            총 {data.length.toLocaleString()}개 데이터 포인트, {Object.keys(clusterStats).length}개 클러스터
          </p>
        </div>
        
        <div className="flex-1 bg-white rounded-lg border border-gray-200 p-4">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 80, bottom: 20, left: 20 }}>
              <XAxis 
                type="number" 
                dataKey="x" 
                domain={[-50, 50]}
                tick={{ fontSize: 12 }}
                label={{ value: '', position: 'insideBottom', offset: -10 }}
              />
              <YAxis 
                type="number" 
                dataKey="y" 
                domain={[-50, 50]}
                tick={{ fontSize: 12 }}
                label={{ value: '', angle: -90, position: 'insideLeft' }}
              />
              <ZAxis range={[20, 20]} />
              <Tooltip content={<CustomTooltip />} />
              <Scatter 
                data={data} 
                shape={<CustomDot />}
                isAnimationActive={false}
              />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
        
        <div className="mt-4 grid grid-cols-6 gap-2">
          {Object.keys(clusterStats).map(clusterId => {
            const clusterData = data.find(d => d.cluster === parseInt(clusterId));
            return (
              <div
                key={clusterId}
                className={`p-2 rounded border cursor-pointer transition-all ${
                  hoveredCluster === parseInt(clusterId)
                    ? 'border-gray-800 shadow-md'
                    : 'border-gray-200'
                }`}
                onMouseEnter={() => setHoveredCluster(parseInt(clusterId))}
                onMouseLeave={() => setHoveredCluster(null)}
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 rounded"
                    style={{ backgroundColor: clusterData?.color }}
                  />
                  <div>
                    <p className="text-xs font-medium">클러스터 {clusterId}</p>
                    <p className="text-xs text-gray-600">{clusterStats[clusterId]}개</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="text-sm font-semibold text-blue-900 mb-2">💡 실제 데이터 적용 방법</h3>
          <p className="text-xs text-blue-800 mb-2">
            현재는 샘플 데이터로 시각화되어 있습니다. 실제 데이터 형식:
          </p>
          <code className="block bg-white p-2 rounded text-xs text-gray-800 border border-blue-200">
            {`[{ x: 10.5, y: -20.3, cluster: 0 }, ...]`}
          </code>
          <p className="text-xs text-blue-700 mt-2">
            • x, y: 좌표값 (숫자)<br />
            • cluster: 클러스터 ID (0부터 시작하는 정수)
          </p>
        </div>
      </div>
    </div>
  );
};

export default ClusterVisualization;