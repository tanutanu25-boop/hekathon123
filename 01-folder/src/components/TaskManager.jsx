import React, { useState } from "react";
import "./TaskManager.css";

function TaskManager() {
  const [task, setTask] = useState("");
  const [taskList, setTaskList] = useState([]);

  function addTask() {
    if (task.trim() !== "") {
      setTaskList([...taskList, task]);
      setTask("");
    }
  }

  function removeTask(index) {
    const newList = taskList.filter((item, i) => i !== index);
    setTaskList(newList);
  }

  return (
    <div className="task-container">
      <h2>Task Manager</h2>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter your task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTask}>Add</button>
      </div>

      <ul className="task-list">
        {taskList.map((item, index) => (
          <li key={index}>
            {item}

            <button
              className="delete-btn"
              onClick={() => removeTask(index)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskManager;