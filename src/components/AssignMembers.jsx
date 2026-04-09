import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

const AssignMembers = ({ projectId }) => {
  const { usersData, assignMember } = useContext(AppContext);
  const [selected, setSelected] = useState("");

  return (
    <div>
      <select onChange={(e) => setSelected(e.target.value)}>
        <option value="">Assign Member</option>
        {usersData
          .filter((u) => u.role === "member")
          .map((u) => (
            <option key={u.id} value={u.name}>
              {u.name}
            </option>
          ))}
      </select>

      <button onClick={() => assignMember(projectId, selected)}>
        Assign
      </button>
    </div>
  );
};

export default AssignMembers;