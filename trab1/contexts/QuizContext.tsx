import React, { createContext, useContext, useState } from 'react';

type User = {
  name: string;
  email: string;
};

type QuizContextType = {
  user: User | null;
  score: number;
  setUser: (user: User) => void;
  addPoint: () => void;
  reset: () => void;
};

const QuizContext = createContext<QuizContextType | null>(null);

export const QuizProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [score, setScore] = useState(0);

  const addPoint = () => setScore(prev => prev + 1);

  const reset = () => {
    setUser(null);
    setScore(0);
  };

  return (
    <QuizContext.Provider value={{ user, score, setUser, addPoint, reset }}>
      {children}
    </QuizContext.Provider>
  );
};

export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (!context) throw new Error('useQuiz must be used inside QuizProvider');
  return context;
};
