// Display a list of tasks with links to their detail pages.
// ● Include your mock task dataset from step 2 inside of the TaskList
// component.
// ● Use the .map() method to iterate through tasks.
// ● Make sure to create a Link component that navigates to /task/${task.id}.

import { Link } from 'react-router-dom';
import tasks from './mockData.json';

export default function TaskList() {
  return (
    <div className="page">
      <h1>Task List</h1>
      <p>Click a task to learn more: </p>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className="task-item">
            <Link to={`/task/${task.id}`} className="task-link">
              <span className="task-id">#{task.id}</span>
              <span className="task-title">{task.title}</span>
              <span className="task-arrow">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}