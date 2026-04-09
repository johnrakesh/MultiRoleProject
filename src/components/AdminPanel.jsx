import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import "../styles/admin.css";

const AdminPanel = () => {
    const { usersData, createProjectWithTask } = useContext(AppContext);

    const [projectName, setProjectName] = useState("");
    const [member, setMember] = useState("");
    const [taskTitle, setTaskTitle] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = () => {
        if (!projectName || !member || !taskTitle) {
            setError("All fields are mandatory");
            return;
        }

        setLoading(true);

        setTimeout(() => {
            createProjectWithTask({ projectName, member, taskTitle });
            setProjectName("");
            setMember("");
            setTaskTitle("");
            setError("");
            setLoading(false);
        }, 600); // subtle UX delay (feels intentional)
    };

    return (
        <div className="admin-card">
            <h3>Create Project & Assign Task</h3>

            {error && <p className="error">{error}</p>}

            <div className="admin-form-row">
                <input
                    type="text"
                    placeholder="Project Name"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                />

                <select
                    value={member}
                    onChange={(e) => setMember(e.target.value)}
                >
                    <option value="">Select Member</option>
                    {usersData
                        .filter((u) => u.role === "member")
                        .map((u) => (
                            <option key={u.id}>{u.name}</option>
                        ))}
                </select>

                <input
                    type="text"
                    placeholder="Task Title"
                    value={taskTitle}
                    onChange={(e) => setTaskTitle(e.target.value)}
                />

                <button
                    className="simple-action-btn"
                    onClick={handleSubmit}
                    disabled={loading}
                >
                    {loading ? "Saving..." : "Create & Assign"}
                </button>
            </div>
        </div>
    );
};

export default AdminPanel;
