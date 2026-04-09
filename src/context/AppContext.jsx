import { createContext, useEffect, useState } from "react";
import { usersData } from "../data/mockData";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // ✅ LOAD FROM LOCAL STORAGE
  const [projects, setProjects] = useState(() => {
    const stored = localStorage.getItem("projects");
    return stored ? JSON.parse(stored) : [];
  });

  // ✅ SAVE TO LOCAL STORAGE ON CHANGE
  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  const login = (name) => {
    setUser(usersData.find((u) => u.name === name));
  };

  const createProjectWithTask = ({ projectName, member, taskTitle }) => {
    const newProject = {
      id: Date.now(),
      name: projectName,
      members: [member],
      tasks: [
        {
          id: Date.now(),
          title: taskTitle,
          owner: member,
          status: "TODO",
        },
      ],
    };

    setProjects([...projects, newProject]);
  };

  const deleteTask = (projectId, taskId) => {
    setProjects(
      projects.map((p) =>
        p.id === projectId
          ? { ...p, tasks: p.tasks.filter((t) => t.id !== taskId) }
          : p
      )
    );
  };

  const updateTaskStatus = (projectId, taskId, status) => {
    setProjects(
      projects.map((p) =>
        p.id === projectId
          ? {
              ...p,
              tasks: p.tasks.map((t) =>
                t.id === taskId ? { ...t, status } : t
              ),
            }
          : p
      )
    );
  };

  return (
    <AppContext.Provider
      value={{
        user,
        login,
        usersData,
        projects,
        createProjectWithTask,
        deleteTask,
        updateTaskStatus,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
