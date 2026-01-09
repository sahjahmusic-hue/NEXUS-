import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import {
  Appbar,
  List,
  Switch,
  Button,
  Text,
  Card,
  Title,
  Paragraph,
  ProgressBar,
  Divider,
} from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import ModelManager from '../models/ModelManager';

const SettingsScreen = () => {
  const navigation = useNavigation();
  const [models, setModels] = useState([]);
  const [downloadProgress, setDownloadProgress] = useState({});
  const [settings, setSettings] = useState({
    offlineMode: true,
    autoSave: true,
  });

  useEffect(() => {
    loadAvailableModels();
  }, []);

  const loadAvailableModels = async () => {
    try {
      const availableModels = await ModelManager.getAvailableModels();
      setModels(availableModels);
    } catch (error) {
      console.error('Error loading models:', error);
    }
  };

  const handleDownloadModel = async (modelId) => {
    try {
      Alert.alert(
        'Download Model',
        `This will download ${models.find(m => m.id === modelId)?.size} of data. Continue?`,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Download',
            onPress: async () => {
              await ModelManager.downloadModel(
                modelId,
                (progress) => {
                  setDownloadProgress({ ...downloadProgress, [modelId]: progress });
                }
              );
              await loadAvailableModels();
            },
          },
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to download model');
      console.error('Error downloading model:', error);
    }
  };

  const handleDeleteModel = async (modelId) => {
    try {
      Alert.alert(
        'Delete Model',
        'Are you sure you want to delete this model?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Delete',
            style: 'destructive',
            onPress: async () => {
              await ModelManager.deleteModel(modelId);
              await loadAvailableModels();
            },
          },
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to delete model');
      console.error('Error deleting model:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Settings" />
      </Appbar.Header>

      <ScrollView style={styles.content}>
        <Card style={styles.card}>
          <Card.Content>
            <Title>AI Models</Title>
            <Paragraph style={styles.subtitle}>
              Download AI models to use offline
            </Paragraph>
          </Card.Content>
        </Card>

        {models.map((model) => (
          <List.Item
            key={model.id}
            title={model.name}
            description={`${model.size} • ${model.description}`}
            left={(props) => <List.Icon {...props} icon={model.downloaded ? 'check-circle' : 'download'} />}
            right={(props) =>
              model.downloaded ? (
                <Button
                  mode="text"
                  onPress={() => handleDeleteModel(model.id)}
                  compact
                >
                  Delete
                </Button>
              ) : (
                <Button
                  mode="contained"
                  onPress={() => handleDownloadModel(model.id)}
                  compact
                  disabled={downloadProgress[model.id] !== undefined}
                >
                  {downloadProgress[model.id] !== undefined
                    ? `${Math.round(downloadProgress[model.id])}%`
                    : 'Download'}
                </Button>
              )
            }
          />
        ))}

        {Object.keys(downloadProgress).length > 0 && (
          <View style={styles.progressContainer}>
            {Object.entries(downloadProgress).map(([modelId, progress]) => (
              <View key={modelId} style={styles.progressItem}>
                <Text>Downloading...</Text>
                <ProgressBar progress={progress / 100} style={styles.progressBar} />
              </View>
            ))}
          </View>
        )}

        <Divider style={styles.divider} />

        <Card style={styles.card}>
          <Card.Content>
            <Title>App Settings</Title>
          </Card.Content>
        </Card>

        <List.Item
          title="Offline Mode"
          description="Use only on-device AI models"
          left={(props) => <List.Icon {...props} icon="wifi-off" />}
          right={() => (
            <Switch
              value={settings.offlineMode}
              onValueChange={(value) =>
                setSettings({ ...settings, offlineMode: value })
              }
            />
          )}
        />

        <List.Item
          title="Auto-save"
          description="Automatically save changes"
          left={(props) => <List.Icon {...props} icon="content-save-auto" />}
          right={() => (
            <Switch
              value={settings.autoSave}
              onValueChange={(value) =>
                setSettings({ ...settings, autoSave: value })
              }
            />
          )}
        />

        <Divider style={styles.divider} />

        <Card style={styles.card}>
          <Card.Content>
            <Title>About</Title>
            <Paragraph style={styles.aboutText}>
              AI App Builder v1.0.0
            </Paragraph>
            <Paragraph style={styles.aboutText}>
              Open Source Chatbot Builder
            </Paragraph>
            <Paragraph style={styles.aboutText}>
              Built with React Native
            </Paragraph>
            <Button
              mode="outlined"
              onPress={() => {
                Alert.alert(
                  'License',
                  'This app is open source under the MIT License.\n\nYou are free to use, modify, and distribute this software.'
                );
              }}
              style={styles.licenseButton}
            >
              View License
            </Button>
          </Card.Content>
        </Card>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
  },
  card: {
    margin: 16,
    marginBottom: 8,
  },
  subtitle: {
    marginTop: 8,
    color: '#666',
  },
  divider: {
    marginVertical: 16,
  },
  progressContainer: {
    padding: 16,
  },
  progressItem: {
    marginBottom: 16,
  },
  progressBar: {
    marginTop: 8,
  },
  aboutText: {
    marginTop: 8,
    color: '#666',
  },
  licenseButton: {
    marginTop: 16,
  },
});

export default SettingsScreen;
