import { useParams, Link } from 'react-router-dom'
import '../index.css'
import tasks from './mockData.json'

export default function TaskDetail() {

  const { id } = useParams()
  const taskId = parseInt(id)

  // Edge case: id is not a number (ex: /task/abc)
  if (isNaN(taskId)) {
    return (
      <div className="page">
        <h1>Invalid Task ID</h1>
        <p>"{id}" is not a valid task ID. Please use a number.</p>
        <Link to="/">← Back to task list</Link>
      </div>
    )
  }

  // Find the task in the data that matches the ID from the URL
  const task = tasks.find((t) => t.id === taskId)

  // Edge case: no task found with that ID (ex: /task/999)
  if (!task) {
    return (
      <div className="page">
        <h1>Task Not Found</h1>
        <p>There is no task with ID {taskId}.</p>
        <Link to="/">← Back to task list</Link>
      </div>
    )
  }

  // task found, show its details
  return (
    <div className="page">
      <Link to="/" className="back-link">← Back to task list</Link>

      <div className="task-detail">
        <p className="task-detail-id">Task #{task.id}</p>
        <h1 className="task-detail-title">{task.title}</h1>
        <p className="task-detail-description">{task.description}</p>
      </div>
    </div>
  )
}