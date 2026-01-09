import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import {
  Appbar,
  Button,
  Portal,
  Modal,
  Text,
} from 'react-native-paper';
import { useNavigation, useRoute } from '@react-navigation/native';
import FlowCanvas from '../components/FlowCanvas';
import NodeToolbar from '../components/NodeToolbar';
import PropertyPanel from '../components/PropertyPanel';
import { saveProject } from '../utils/storage';

const BuilderScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const [project, setProject] = useState(route.params?.project || null);
  const [selectedNode, setSelectedNode] = useState(null);
  const [showProperties, setShowProperties] = useState(false);

  useEffect(() => {
    if (route.params?.project) {
      setProject(route.params.project);
    }
  }, [route.params]);

  const handleSave = async () => {
    try {
      await saveProject(project);
      navigation.goBack();
    } catch (error) {
      console.error('Error saving project:', error);
    }
  };

  const handleTest = () => {
    navigation.navigate('Chat', { project });
  };

  const handleAddNode = (nodeType) => {
    const newNode = {
      id: `node_${Date.now()}`,
      type: nodeType,
      x: 150,
      y: 150,
      data: getDefaultNodeData(nodeType),
    };

    setProject({
      ...project,
      nodes: [...(project.nodes || []), newNode],
    });
  };

  const getDefaultNodeData = (nodeType) => {
    switch (nodeType) {
      case 'message':
        return { message: 'Enter your message' };
      case 'ai_response':
        return { prompt: 'AI will respond here', temperature: 0.7 };
      case 'user_input':
        return { placeholder: 'User input' };
      case 'branch':
        return { condition: '', trueNext: null, falseNext: null };
      default:
        return {};
    }
  };

  const handleNodeMove = (nodeId, x, y) => {
    setProject({
      ...project,
      nodes: project.nodes.map((node) =>
        node.id === nodeId ? { ...node, x, y } : node
      ),
    });
  };

  const handleNodeSelect = (node) => {
    setSelectedNode(node);
    setShowProperties(true);
  };

  const handleUpdateNodeData = (nodeId, newData) => {
    setProject({
      ...project,
      nodes: project.nodes.map((node) =>
        node.id === nodeId ? { ...node, data: { ...node.data, ...newData } } : node
      ),
    });
  };

  const handleConnect = (fromNodeId, toNodeId) => {
    const newConnection = {
      id: `conn_${Date.now()}`,
      from: fromNodeId,
      to: toNodeId,
    };
    setProject({
      ...project,
      connections: [...(project.connections || []), newConnection],
    });
  };

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title={project?.name || 'Chatbot Builder'} />
        <Appbar.Action icon="play" onPress={handleTest} />
        <Appbar.Action icon="content-save" onPress={handleSave} />
      </Appbar.Header>

      <View style={styles.content}>
        <NodeToolbar onAddNode={handleAddNode} />

        <ScrollView style={styles.canvas} horizontal>
          <ScrollView>
            <FlowCanvas
              nodes={project?.nodes || []}
              connections={project?.connections || []}
              onNodeMove={handleNodeMove}
              onNodeSelect={handleNodeSelect}
              onConnect={handleConnect}
            />
          </ScrollView>
        </ScrollView>
      </View>

      <Portal>
        <Modal
          visible={showProperties}
          onDismiss={() => setShowProperties(false)}
          contentContainerStyle={styles.modal}
        >
          <PropertyPanel
            node={selectedNode}
            onUpdate={(data) => handleUpdateNodeData(selectedNode?.id, data)}
            onClose={() => setShowProperties(false)}
          />
        </Modal>
      </Portal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    flexDirection: 'row',
  },
  canvas: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  modal: {
    backgroundColor: 'white',
    padding: 20,
    margin: 20,
    borderRadius: 8,
  },
});

export default BuilderScreen;
