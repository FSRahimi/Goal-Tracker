import { createContext, useState, useEffect } from "react";

export const GoalContext = createContext();

export const GoalProvider = ({ children }) => {
  const [goals, setGoals] = useState(
    JSON.parse(localStorage.getItem("goals")) || []
  );

  const [xp, setXp] = useState(JSON.parse(localStorage.getItem("xp")) || 0);

  useEffect(() => {
    localStorage.setItem("goals", JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem("xp", JSON.stringify(xp));
  }, [xp]);

  return (
    <GoalContext.Provider value={{ goals, setGoals, xp, setXp }}>
      {children}
    </GoalContext.Provider>
  );
};
