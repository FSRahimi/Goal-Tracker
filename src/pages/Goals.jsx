import { useContext } from "react";
import { GoalContext } from "../context/GoalContext";

function Goals() {
  const { goals, setGoals, xp, setXp } = useContext(GoalContext);

  // ✅ UPDATE PROGRESS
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

  // ❌ DELETE GOAL
  const deleteGoal = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this goal?"
    );

    if (confirmDelete) {
      setGoals(goals.filter((goal) => goal.id !== id));
    }
  };

  return (
    <div style={styles.container}>
      <h1>All Goals</h1>

      {goals.length === 0 ? (
        <p>No goals yet. Create one!</p>
      ) : (
        goals.map((goal) => (
          <div key={goal.id} style={styles.card}>
            <h2>{goal.title}</h2>

            <p>Category: {goal.category}</p>

            <p>
              Progress: {goal.progress} / {goal.target}
            </p>

            <p>Status: {goal.status}</p>

            {/* Progress Bar */}
            <div style={styles.bar}>
              <div
                style={{
                  ...styles.progress,
                  width: `${(goal.progress / goal.target) * 100}%`
                }}
              ></div>
            </div>

            {/* Buttons */}
            <div style={styles.buttons}>
              <button onClick={() => updateProgress(goal.id)}>
                + Progress
              </button>

              <button onClick={() => deleteGoal(goal.id)}>Delete</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Goals;

/* ================= STYLE ================= */

const styles = {
  container: {
    padding: "20px"
  },

  card: {
    border: "1px solid #ddd",
    padding: "15px",
    marginBottom: "15px",
    borderRadius: "10px"
  },

  bar: {
    width: "100%",
    height: "10px",
    backgroundColor: "#eee",
    borderRadius: "5px",
    marginTop: "10px"
  },

  progress: {
    height: "10px",
    backgroundColor: "#4caf50",
    borderRadius: "5px"
  },

  buttons: {
    marginTop: "10px",
    display: "flex",
    gap: "10px"
  }
};
