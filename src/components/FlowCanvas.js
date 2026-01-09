import React, { useState } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Svg, { Line } from 'react-native-svg';
import FlowNode from './FlowNode';

const CANVAS_WIDTH = Dimensions.get('window').width * 2;
const CANVAS_HEIGHT = Dimensions.get('window').height * 2;

const FlowCanvas = ({ nodes, connections, onNodeMove, onNodeSelect, onConnect }) => {
  const [selectedNodeId, setSelectedNodeId] = useState(null);

  const handleNodePress = (node) => {
    setSelectedNodeId(node.id);
    onNodeSelect(node);
  };

  const getNodeCenter = (node) => {
    return {
      x: node.x + 80, // half of node width (160/2)
      y: node.y + 40, // half of node height (80/2)
    };
  };

  const renderConnection = (connection) => {
    const fromNode = nodes.find((n) => n.id === connection.from);
    const toNode = nodes.find((n) => n.id === connection.to);

    if (!fromNode || !toNode) return null;

    const from = getNodeCenter(fromNode);
    const to = getNodeCenter(toNode);

    return (
      <Line
        key={connection.id}
        x1={from.x}
        y1={from.y}
        x2={to.x}
        y2={to.y}
        stroke="#666"
        strokeWidth={2}
        markerEnd="url(#arrowhead)"
      />
    );
  };

  return (
    <View style={styles.container}>
      <Svg
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        style={styles.svg}
      >
        <defs>
          <marker
            id="arrowhead"
            markerWidth="10"
            markerHeight="10"
            refX="9"
            refY="3"
            orient="auto"
            markerUnits="strokeWidth"
          >
            <polygon points="0 0, 10 3, 0 6" fill="#666" />
          </marker>
        </defs>
        {connections.map(renderConnection)}
      </Svg>

      {nodes.map((node) => (
        <FlowNode
          key={node.id}
          node={node}
          onPress={handleNodePress}
          onMove={onNodeMove}
          isSelected={node.id === selectedNodeId}
        />
      ))}

      <View style={styles.grid} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: CANVAS_WIDTH,
    height: CANVAS_HEIGHT,
    backgroundColor: '#fafafa',
    position: 'relative',
  },
  svg: {
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 0,
  },
  grid: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'transparent',
    backgroundImage: 'radial-gradient(circle, #ddd 1px, transparent 1px)',
    backgroundSize: '20px 20px',
  },
});

export default FlowCanvas;
