import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, Surface, IconButton } from 'react-native-paper';

const FlowNode = ({ node, onPress, onMove, isSelected }) => {
  const getNodeColor = (type) => {
    switch (type) {
      case 'start':
        return '#4caf50';
      case 'message':
        return '#2196f3';
      case 'ai_response':
        return '#9c27b0';
      case 'user_input':
        return '#ff9800';
      case 'branch':
        return '#f44336';
      case 'end':
        return '#607d8b';
      default:
        return '#757575';
    }
  };

  const getNodeIcon = (type) => {
    switch (type) {
      case 'start':
        return 'play-circle';
      case 'message':
        return 'message-text';
      case 'ai_response':
        return 'robot';
      case 'user_input':
        return 'keyboard';
      case 'branch':
        return 'source-branch';
      case 'end':
        return 'stop-circle';
      default:
        return 'circle';
    }
  };

  const getNodeLabel = (node) => {
    switch (node.type) {
      case 'start':
        return 'Start';
      case 'message':
        return node.data?.message || 'Message';
      case 'ai_response':
        return 'AI Response';
      case 'user_input':
        return 'User Input';
      case 'branch':
        return 'Branch';
      case 'end':
        return 'End';
      default:
        return node.type;
    }
  };

  const backgroundColor = getNodeColor(node.type);

  return (
    <View
      style={[
        styles.container,
        { left: node.x, top: node.y },
        isSelected && styles.selected,
      ]}
    >
      <TouchableOpacity onPress={() => onPress(node)} activeOpacity={0.8}>
        <Surface style={[styles.node, { backgroundColor }]}>
          <View style={styles.header}>
            <IconButton
              icon={getNodeIcon(node.type)}
              size={20}
              iconColor="#fff"
              style={styles.icon}
            />
            <Text style={styles.label} numberOfLines={2}>
              {getNodeLabel(node)}
            </Text>
          </View>

          <View style={styles.handles}>
            <View style={[styles.handle, styles.inputHandle]} />
            <View style={[styles.handle, styles.outputHandle]} />
          </View>
        </Surface>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    zIndex: 1,
  },
  selected: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  node: {
    width: 160,
    minHeight: 80,
    borderRadius: 12,
    padding: 12,
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    margin: 0,
    padding: 0,
  },
  label: {
    flex: 1,
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  handles: {
    marginTop: 8,
  },
  handle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#fff',
    position: 'absolute',
  },
  inputHandle: {
    top: -20,
    left: '50%',
    marginLeft: -6,
  },
  outputHandle: {
    bottom: -20,
    left: '50%',
    marginLeft: -6,
  },
});

export default FlowNode;
