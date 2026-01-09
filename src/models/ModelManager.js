import RNFS from 'react-native-fs';

const MODELS = [
  {
    id: 'distilgpt2',
    name: 'DistilGPT-2',
    description: 'Lightweight conversational model, fast inference',
    size: '320MB',
    url: 'https://huggingface.co/distilgpt2/resolve/main/pytorch_model.bin',
    downloaded: false,
  },
  {
    id: 'gpt2-small',
    name: 'GPT-2 Small',
    description: 'Better quality responses, slower inference',
    size: '500MB',
    url: 'https://huggingface.co/gpt2/resolve/main/pytorch_model.bin',
    downloaded: false,
  },
  {
    id: 'demo-model',
    name: 'Demo Model (Built-in)',
    description: 'Simple rule-based responses for testing',
    size: '0MB',
    url: null,
    downloaded: true,
  },
];

class ModelManager {
  static async getAvailableModels() {
    try {
      const modelsWithStatus = await Promise.all(
        MODELS.map(async (model) => {
          if (model.id === 'demo-model') {
            return { ...model, downloaded: true };
          }

          const modelPath = `${RNFS.DocumentDirectoryPath}/models/${model.id}`;
          const exists = await RNFS.exists(modelPath);

          return {
            ...model,
            downloaded: exists,
          };
        })
      );

      return modelsWithStatus;
    } catch (error) {
      console.error('Error getting available models:', error);
      return MODELS;
    }
  }

  static async downloadModel(modelId, onProgress) {
    try {
      const model = MODELS.find((m) => m.id === modelId);
      if (!model || !model.url) {
        throw new Error('Model not found or no download URL');
      }

      const modelDir = `${RNFS.DocumentDirectoryPath}/models`;
      const modelPath = `${modelDir}/${modelId}`;

      await RNFS.mkdir(modelDir);

      const downloadResult = await RNFS.downloadFile({
        fromUrl: model.url,
        toFile: modelPath,
        progress: (res) => {
          const progress = (res.bytesWritten / res.contentLength) * 100;
          if (onProgress) {
            onProgress(progress);
          }
        },
      }).promise;

      if (downloadResult.statusCode === 200) {
        return true;
      } else {
        throw new Error(`Download failed with status ${downloadResult.statusCode}`);
      }
    } catch (error) {
      console.error('Error downloading model:', error);
      throw error;
    }
  }

  static async deleteModel(modelId) {
    try {
      if (modelId === 'demo-model') {
        throw new Error('Cannot delete built-in demo model');
      }

      const modelPath = `${RNFS.DocumentDirectoryPath}/models/${modelId}`;
      const exists = await RNFS.exists(modelPath);

      if (exists) {
        await RNFS.unlink(modelPath);
        return true;
      }

      return false;
    } catch (error) {
      console.error('Error deleting model:', error);
      throw error;
    }
  }

  static async loadModel(modelId) {
    try {
      if (modelId === 'demo-model') {
        return { type: 'demo', id: modelId };
      }

      const modelPath = `${RNFS.DocumentDirectoryPath}/models/${modelId}`;
      const exists = await RNFS.exists(modelPath);

      if (!exists) {
        throw new Error('Model not found. Please download it first.');
      }

      return {
        type: 'local',
        id: modelId,
        path: modelPath,
      };
    } catch (error) {
      console.error('Error loading model:', error);
      throw error;
    }
  }

  static async getModelPath(modelId) {
    return `${RNFS.DocumentDirectoryPath}/models/${modelId}`;
  }
}

export default ModelManager;
