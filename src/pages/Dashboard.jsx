import { useContext } from "react";
import { GoalContext } from "../context/GoalContext";

function Dashboard() {
  const { goals, xp } = useContext(GoalContext);

  const completed = goals.filter((goal) => goal.status === "completed").length;

  return (
    <div>
      <h1>Dashboard</h1>

      <h2>Total XP: {xp}</h2>
      <h2>Completed Goals: {completed}</h2>

      {goals.slice(0, 3).map((goal) => (
        <div key={goal.id}>{goal.title}</div>
      ))}
    </div>
  );
}

export default Dashboard;
