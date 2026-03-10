
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import TaskList from './components/TaskList'
import TaskDetail from './components/TaskDetail'

function NotFound() {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>404 - Page Not Found</h1>
      <p>That page does not exist.</p>
      <Link to="/">← Go back to task list</Link>
    </div>
  )
}


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TaskList />} />
        <Route path="/task/:id" element={<TaskDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}