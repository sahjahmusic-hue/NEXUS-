import AsyncStorage from '@react-native-async-storage/async-storage';

const PROJECTS_KEY = '@ai_app_builder:projects';
const SETTINGS_KEY = '@ai_app_builder:settings';

export const saveProject = async (project) => {
  try {
    const projects = await loadProjects();
    const existingIndex = projects.findIndex((p) => p.id === project.id);

    if (existingIndex >= 0) {
      projects[existingIndex] = project;
    } else {
      projects.push(project);
    }

    await AsyncStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
    return true;
  } catch (error) {
    console.error('Error saving project:', error);
    throw error;
  }
};

export const loadProjects = async () => {
  try {
    const projectsJson = await AsyncStorage.getItem(PROJECTS_KEY);
    if (projectsJson) {
      return JSON.parse(projectsJson);
    }
    return [];
  } catch (error) {
    console.error('Error loading projects:', error);
    return [];
  }
};

export const loadProject = async (projectId) => {
  try {
    const projects = await loadProjects();
    return projects.find((p) => p.id === projectId);
  } catch (error) {
    console.error('Error loading project:', error);
    throw error;
  }
};

export const deleteProject = async (projectId) => {
  try {
    const projects = await loadProjects();
    const filteredProjects = projects.filter((p) => p.id !== projectId);
    await AsyncStorage.setItem(PROJECTS_KEY, JSON.stringify(filteredProjects));
    return true;
  } catch (error) {
    console.error('Error deleting project:', error);
    throw error;
  }
};

export const exportProject = async (project) => {
  try {
    return JSON.stringify(project, null, 2);
  } catch (error) {
    console.error('Error exporting project:', error);
    throw error;
  }
};

export const importProject = async (projectJson) => {
  try {
    const project = JSON.parse(projectJson);
    await saveProject(project);
    return project;
  } catch (error) {
    console.error('Error importing project:', error);
    throw error;
  }
};

export const saveSettings = async (settings) => {
  try {
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    return true;
  } catch (error) {
    console.error('Error saving settings:', error);
    throw error;
  }
};

export const loadSettings = async () => {
  try {
    const settingsJson = await AsyncStorage.getItem(SETTINGS_KEY);
    if (settingsJson) {
      return JSON.parse(settingsJson);
    }
    return {
      offlineMode: true,
      autoSave: true,
      selectedModel: null,
    };
  } catch (error) {
    console.error('Error loading settings:', error);
    return {};
  }
};
