import { FaTachometerAlt, FaTasks, FaCog, FaMoon } from "react-icons/fa";
import { useState } from "react";
import TaskList from "../components/TaskList";

function Dashboard() {

  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "layout dark" : "layout"}>

      {/* Sidebar */}
      <div className="sidebar">
        <h2>Task Manager</h2>

        <button onClick={() => setDarkMode(!darkMode)}>
          <FaMoon /> {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
        <p><FaTachometerAlt /> Dashboard</p>
        <p><FaTasks /> My Tasks</p>
        <p><FaCog /> Settings</p>
      </div>

      {/* Main Content */}
      <div className="main">
        <h1>Dashboard</h1>

        <TaskList />
      </div>

    </div>
  );
}

export default Dashboard;

