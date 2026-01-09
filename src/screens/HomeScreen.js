import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import {
  Text,
  FAB,
  Card,
  Title,
  Paragraph,
  IconButton,
  Surface,
  useTheme,
} from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { loadProjects, deleteProject } from '../utils/storage';

const HomeScreen = () => {
  const [projects, setProjects] = useState([]);
  const navigation = useNavigation();
  const theme = useTheme();

  useEffect(() => {
    loadProjectList();
  }, []);

  const loadProjectList = async () => {
    try {
      const loadedProjects = await loadProjects();
      setProjects(loadedProjects);
    } catch (error) {
      console.error('Error loading projects:', error);
    }
  };

  const handleCreateProject = () => {
    const newProject = {
      id: Date.now().toString(),
      name: `Chatbot ${projects.length + 1}`,
      createdAt: new Date().toISOString(),
      nodes: [
        {
          id: 'start',
          type: 'start',
          x: 100,
          y: 100,
          data: { message: 'Welcome!' },
        },
      ],
      connections: [],
    };
    navigation.navigate('Builder', { project: newProject });
  };

  const handleDeleteProject = async (projectId) => {
    try {
      await deleteProject(projectId);
      await loadProjectList();
    } catch (error) {
      console.error('Error deleting project:', error);
    }
  };

  const renderProjectCard = ({ item }) => (
    <Card style={styles.card}>
      <TouchableOpacity
        onPress={() => navigation.navigate('Builder', { project: item })}
      >
        <Card.Content>
          <View style={styles.cardHeader}>
            <View style={styles.cardInfo}>
              <Title>{item.name}</Title>
              <Paragraph>
                Created: {new Date(item.createdAt).toLocaleDateString()}
              </Paragraph>
              <Paragraph>{item.nodes?.length || 0} nodes</Paragraph>
            </View>
            <IconButton
              icon="delete"
              size={24}
              onPress={() => handleDeleteProject(item.id)}
            />
          </View>
        </Card.Content>
      </TouchableOpacity>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Surface style={styles.header}>
        <Title style={styles.headerTitle}>AI App Builder</Title>
        <IconButton
          icon="cog"
          size={24}
          onPress={() => navigation.navigate('Settings')}
        />
      </Surface>

      {projects.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No chatbots yet</Text>
          <Text style={styles.emptySubtext}>
            Create your first AI chatbot to get started
          </Text>
        </View>
      ) : (
        <FlatList
          data={projects}
          renderItem={renderProjectCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
        />
      )}

      <FAB
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        icon="plus"
        onPress={handleCreateProject}
        label="New Chatbot"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    elevation: 4,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  list: {
    padding: 16,
  },
  card: {
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardInfo: {
    flex: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
});

export default HomeScreen;
