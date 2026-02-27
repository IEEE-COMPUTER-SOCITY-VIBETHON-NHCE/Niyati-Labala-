import { useState, useEffect } from 'react';

const STORAGE_KEY = 'smartcampus_joined_hobbies';

export function useJoinedHobbies() {
  const [joinedHobbies, setJoinedHobbies] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(joinedHobbies));
  }, [joinedHobbies]);

  const joinHobby = (hobbyId: string) => {
    setJoinedHobbies(prev => 
      prev.includes(hobbyId) ? prev : [...prev, hobbyId]
    );
  };

  const leaveHobby = (hobbyId: string) => {
    setJoinedHobbies(prev => prev.filter(id => id !== hobbyId));
  };

  const toggleHobby = (hobbyId: string) => {
    setJoinedHobbies(prev => 
      prev.includes(hobbyId) 
        ? prev.filter(id => id !== hobbyId)
        : [...prev, hobbyId]
    );
  };

  const isJoined = (hobbyId: string) => {
    return joinedHobbies.includes(hobbyId);
  };

  return {
    joinedHobbies,
    joinHobby,
    leaveHobby,
    toggleHobby,
    isJoined,
  };
}
