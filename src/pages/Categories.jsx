import { useContext } from "react";
import { GoalContext } from "../context/GoalContext";

function Categories() {
  const { goals } = useContext(GoalContext);

  const healthGoals = goals.filter((g) => g.category === "Health");

  return (
    <div>
      <h1>Categories</h1>
      <p>Health Goals: {healthGoals.length}</p>
    </div>
  );
}

export default Categories;
