const updateProgress = (id) => {
  const updatedGoals = goals.map((goal) => {
    if (goal.id === id) {
      const newProgress = goal.progress + 1;

      return {
        ...goal,
        progress: newProgress,
        status: newProgress >= goal.target ? "completed" : "active"
      };
    }

    return goal;
  });

  setGoals(updatedGoals);
  setXp((prev) => prev + 20);
};
