import React from "react";

function TaskList({ tasks, toggleComplete }) {
  return (
    <div>
      <h3>📅 Study Plan</h3>
      {tasks.map((task, index) => (
        <div key={index} className="task">
          <div>
            <b>{task.subject}</b> ({task.hours}h)  
            <br />
            <small>
              {task.priority} priority • Due {task.date}
            </small>
          </div>

          <button onClick={() => toggleComplete(index)}>
            {task.completed ? "Undo" : "Done"}
          </button>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
