import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import "../styles/admin.css";

const AdminTaskTable = () => {
  const { projects, deleteTask, updateTaskStatus } =
    useContext(AppContext);

  const [editTaskId, setEditTaskId] = useState(null);
  const [tempStatus, setTempStatus] = useState("");

  const handleEdit = (task) => {
    setEditTaskId(task.id);
    setTempStatus(task.status);
  };

  const handleSave = (projectId, taskId) => {
    updateTaskStatus(projectId, taskId, tempStatus);
    setEditTaskId(null);
    setTempStatus("");
  };

  return (
    <div className="admin-table-container">
      <h3>All Tasks</h3>

      {projects.length === 0 ? (
        <p>No tasks available</p>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Project</th>
              <th>Task</th>
              <th>Member</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {projects.map((project) =>
              project.tasks.map((task) => (
                <tr key={task.id}>
                  <td>{project.name}</td>
                  <td>{task.title}</td>
                  <td>{task.owner}</td>

                  <td>
                    <select
                      className="status-select"
                      disabled={editTaskId !== task.id}
                      value={
                        editTaskId === task.id
                          ? tempStatus
                          : task.status
                      }
                      onChange={(e) =>
                        setTempStatus(e.target.value)
                      }
                    >
                      <option value="TODO">To Do</option>
                      <option value="IN_PROGRESS">In Progress</option>
                      <option value="DONE">Done</option>
                    </select>
                  </td>

                  <td className="action-cell">
                    {editTaskId === task.id ? (
                      <button
                        className="save-btn"
                        onClick={() =>
                          handleSave(project.id, task.id)
                        }
                      >
                        Save
                      </button>
                    ) : (
                      <button
                        className="edit-btn"
                        onClick={() => handleEdit(task)}
                      >
                        Edit
                      </button>
                    )}

                    <button
                      className="danger"
                      onClick={() =>
                        deleteTask(project.id, task.id)
                      }
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminTaskTable;
