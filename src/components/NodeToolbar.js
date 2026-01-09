import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Surface, IconButton, Text } from 'react-native-paper';

const NodeToolbar = ({ onAddNode }) => {
  const nodeTypes = [
    { type: 'message', icon: 'message-text', label: 'Message', color: '#2196f3' },
    { type: 'ai_response', icon: 'robot', label: 'AI Response', color: '#9c27b0' },
    { type: 'user_input', icon: 'keyboard', label: 'User Input', color: '#ff9800' },
    { type: 'branch', icon: 'source-branch', label: 'Branch', color: '#f44336' },
    { type: 'end', icon: 'stop-circle', label: 'End', color: '#607d8b' },
  ];

  return (
    <Surface style={styles.container}>
      <Text style={styles.title}>Nodes</Text>
      <ScrollView>
        {nodeTypes.map((nodeType) => (
          <View key={nodeType.type} style={styles.nodeItem}>
            <IconButton
              icon={nodeType.icon}
              size={24}
              iconColor={nodeType.color}
              style={[styles.button, { backgroundColor: `${nodeType.color}20` }]}
              onPress={() => onAddNode(nodeType.type)}
            />
            <Text style={styles.label}>{nodeType.label}</Text>
          </View>
        ))}
      </ScrollView>
    </Surface>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 120,
    backgroundColor: '#fff',
    borderRightWidth: 1,
    borderRightColor: '#e0e0e0',
    elevation: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    padding: 16,
    paddingBottom: 8,
  },
  nodeItem: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  button: {
    margin: 0,
  },
  label: {
    fontSize: 11,
    textAlign: 'center',
    marginTop: 4,
  },
});

export default NodeToolbar;
