import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const AdminTaskOverview = () => {
  const { projects } = useContext(AppContext);

  return (
    <div>
      <h3>All Tasks (Admin View)</h3>
      {projects.map((p) =>
        p.tasks.map((t) => (
          <p key={t.id}>
            📌 {t.title} | Project: <b>{p.name}</b> | Owner: {t.owner}
          </p>
        ))
      )}
    </div>
  );
};

export default AdminTaskOverview;