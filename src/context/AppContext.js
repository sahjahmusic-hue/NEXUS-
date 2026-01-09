import React, { createContext, useState, useEffect, useContext } from 'react';
import { loadSettings, saveSettings } from '../utils/storage';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [settings, setSettings] = useState({
    offlineMode: true,
    autoSave: true,
    selectedModel: 'demo-model',
    theme: 'light',
  });

  const [currentProject, setCurrentProject] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadAppSettings();
  }, []);

  const loadAppSettings = async () => {
    try {
      const loadedSettings = await loadSettings();
      setSettings({ ...settings, ...loadedSettings });
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const updateSettings = async (newSettings) => {
    try {
      const updatedSettings = { ...settings, ...newSettings };
      setSettings(updatedSettings);
      await saveSettings(updatedSettings);
    } catch (error) {
      console.error('Error updating settings:', error);
      throw error;
    }
  };

  const updateCurrentProject = (project) => {
    setCurrentProject(project);
  };

  const value = {
    settings,
    updateSettings,
    currentProject,
    updateCurrentProject,
    isLoading,
    setIsLoading,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContext;
