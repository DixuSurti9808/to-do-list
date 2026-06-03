import './App.css';
import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

function App() {
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState([]);

     const addTask = () => {
      if (task) {
        setTasks([...tasks, task]);
        setTask("");
      }
    };

  return (
    <>
         <div>
      <h2>To-Do List</h2>

      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />

      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.map((t, index) => (
          <li key={index}>{t}</li>
        ))}
      </ul>
    </div>
    
    </>
  );
}

export default App;
