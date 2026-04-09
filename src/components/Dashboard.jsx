import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import AdminPanel from "./AdminPanel";
import AdminTaskTable from "./AdminTaskTable";
import MemberTaskTable from "./MemberTaskTable";
import "../styles/admin.css";

const Dashboard = () => {
  const { user } = useContext(AppContext);

  return (
    <div className="dashboard-wrapper">
      <h1 className="dashboard-title">
        {user.role === "admin" ? "Admin Dashboard" : "My Tasks"}
      </h1>

      {user.role === "admin" && (
        <>
          <div className="admin-section fade-in">
            <AdminPanel />
          </div>

          <div className="admin-section fade-in delay">
            <AdminTaskTable />
          </div>
        </>
      )}

      {user.role === "member" && <MemberTaskTable />}
    </div>
  );
};

export default Dashboard;