import React, { createContext, useContext, useState, useCallback } from 'react';

const MuseumContext = createContext();

export const SCENES = {
  AVATAR:          'AVATAR',
  HALL:            'HALL',
  HALL_INTERIOR:   'HALL_INTERIOR',
  ROOM_CITY:       'ROOM_CITY',
  ROOM_CLIMATE:    'ROOM_CLIMATE',
  ROOM_WATER:      'ROOM_WATER',
  ROOM_QUIZ:       'ROOM_QUIZ',
  FINAL:           'FINAL',
};

const defaultAvatar = {
  name: 'Visiteur',
  skinColor: '#f5c5a3',
  shirtColor: '#3b82f6',
  pantsColor: '#1e3a5f',
  hairColor: '#4a2c0a',
  gender: 'M',
};

export const MuseumProvider = ({ children }) => {
  const [scene, setScene]   = useState(SCENES.AVATAR);
  const [visited, setVisited] = useState(new Set());
  const [activeInteraction, setActiveInteraction] = useState(null);
  const [avatar, setAvatar] = useState(defaultAvatar);
  const [quizScore, setQuizScore] = useState(0);
  const [metrics, setMetrics] = useState({
    waterLevel: 78,
    pollutionLevel: 22,
    sustainabilityScore: 0,
  });

  const updateMetric = useCallback((name, value) => {
    setMetrics(prev => ({
      ...prev,
      [name]: typeof value === 'function' ? value(prev[name]) : value,
    }));
  }, []);

  const changeScene = useCallback((newScene) => {
    setScene(newScene);
    setVisited(prev => new Set([...prev, newScene]));
    setActiveInteraction(null);
  }, []);

  return (
    <MuseumContext.Provider value={{
      scene, changeScene,
      visited,
      avatar, setAvatar,
      metrics, updateMetric,
      activeInteraction, setActiveInteraction,
      quizScore, setQuizScore,
    }}>
      {children}
    </MuseumContext.Provider>
  );
};

export const useMuseum = () => {
  const ctx = useContext(MuseumContext);
  if (!ctx) throw new Error('useMuseum must be used within MuseumProvider');
  return ctx;
};
