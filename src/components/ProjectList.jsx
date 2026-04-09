import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import TaskList from "./TaskList";

const ProjectList = () => {
  const { user, projects } = useContext(AppContext);

  const visibleProjects =
    user.role === "admin"
      ? projects
      : projects.filter((p) => p.members.includes(user.name));

  return visibleProjects.map((p) => (
    <div key={p.id} className="project">
      <h3>{p.name}</h3>
      <TaskList project={p} />
    </div>
  ));
};

export default ProjectList;