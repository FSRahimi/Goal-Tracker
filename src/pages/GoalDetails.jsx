import { useParams } from "react-router-dom";

function GoalDetails() {
  const { id } = useParams();

  return (
    <div>
      <h1>Goal Details</h1>
      <p>Goal ID: {id}</p>
    </div>
  );
}

export default GoalDetails;
