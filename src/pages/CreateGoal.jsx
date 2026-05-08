import { useState, useContext } from "react";
import { GoalContext } from "../context/GoalContext";
import { useNavigate } from "react-router-dom";

function CreateGoal() {
  const { goals, setGoals } = useContext(GoalContext);
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [target, setTarget] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newGoal = {
      id: Date.now(),
      title,
      category,
      target: Number(target),
      progress: 0,
      status: "active"
    };

    setGoals([...goals, newGoal]);
    navigate("/goals");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Goal Title"
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Category"
        onChange={(e) => setCategory(e.target.value)}
      />

      <input
        type="number"
        placeholder="Target"
        onChange={(e) => setTarget(e.target.value)}
      />

      <button>Create Goal</button>
    </form>
  );
}

export default CreateGoal;
