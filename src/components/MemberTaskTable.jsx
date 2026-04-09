import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import "../styles/member.css";

const MemberTaskTable = () => {
  const { user, projects, updateTaskStatus } = useContext(AppContext);

  const [editTaskId, setEditTaskId] = useState(null);
  const [tempStatus, setTempStatus] = useState("");

  const myTasks = projects
    .filter((p) => p.members.includes(user.name))
    .flatMap((p) =>
      p.tasks
        .filter((t) => t.owner === user.name)
        .map((t) => ({
          projectId: p.id,
          projectName: p.name,
          taskId: t.id,
          title: t.title,
          status: t.status,
        }))
    );

  const handleEdit = (task) => {
    setEditTaskId(task.taskId);
    setTempStatus(task.status);
  };

  const handleSave = (task) => {
    updateTaskStatus(task.projectId, task.taskId, tempStatus);
    setEditTaskId(null);
    setTempStatus("");
  };

  return (
    <div className="member-container">
      <h3 className="member-title">My Tasks</h3>

      {myTasks.length === 0 ? (
        <p className="empty-text">No tasks assigned yet</p>
      ) : (
        <div className="table-wrapper">
          <table className="member-table">
            <thead>
              <tr>
                <th>Project</th>
                <th>Task</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {myTasks.map((task) => (
                <tr key={task.taskId}>
                  <td>{task.projectName}</td>
                  <td>{task.title}</td>

                  <td>
                    <select
                      className="status-select"
                      disabled={editTaskId !== task.taskId}
                      value={
                        editTaskId === task.taskId
                          ? tempStatus
                          : task.status
                      }
                      onChange={(e) => setTempStatus(e.target.value)}
                    >
                      <option value="TODO">To Do</option>
                      <option value="IN_PROGRESS">In Progress</option>
                      <option value="DONE">Done</option>
                    </select>
                  </td>

                  <td>
                    {editTaskId === task.taskId ? (
                      <button
                        className="save-btn"
                        onClick={() => handleSave(task)}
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
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MemberTaskTable;