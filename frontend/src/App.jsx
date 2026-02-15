import { Routes, Route, Navigate } from 'react-router'
import SubjectPage from '@/components/SubjectPage'
import HomePage from '@/components/HomePage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/:subjectId" element={<SubjectPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
