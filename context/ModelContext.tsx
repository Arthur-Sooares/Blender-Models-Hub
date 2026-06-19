import React, { createContext, useContext, useState, useEffect } from 'react';
import { Model } from '../types';
import { models as initialModels } from '../data';

interface ModelContextType {
  models: Model[];
  addModel: (model: Model) => void;
  updateModel: (id: string, updatedModel: Model) => void;
  deleteModel: (id: string) => void;
}

const ModelContext = createContext<ModelContextType | undefined>(undefined);

export const ModelProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [models, setModels] = useState<Model[]>([]);

  // Load from LocalStorage on boot, fallback to data.ts
  useEffect(() => {
    const savedModels = localStorage.getItem('blender-hub-models');
    if (savedModels) {
      try {
        setModels(JSON.parse(savedModels));
      } catch (e) {
        console.error("Failed to parse local models", e);
        setModels(initialModels);
      }
    } else {
      setModels(initialModels);
    }
  }, []);

  // Save to LocalStorage whenever models change
  useEffect(() => {
    if (models.length > 0) {
      localStorage.setItem('blender-hub-models', JSON.stringify(models));
    }
  }, [models]);

  const addModel = (model: Model) => {
    setModels((prev) => [model, ...prev]);
  };

  const updateModel = (id: string, updatedModel: Model) => {
    setModels((prev) => prev.map((m) => (m.id === id ? updatedModel : m)));
  };

  const deleteModel = (id: string) => {
    setModels((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <ModelContext.Provider value={{ models, addModel, updateModel, deleteModel }}>
      {children}
    </ModelContext.Provider>
  );
};

export const useModels = () => {
  const context = useContext(ModelContext);
  if (context === undefined) {
    throw new Error('useModels must be used within a ModelProvider');
  }
  return context;
};
