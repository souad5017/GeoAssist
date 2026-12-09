import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute />} >
          <Route path="/dashboard" element={<h1>Dashboard</h1>} />
        </Route>

      </Routes>
    </BrowserRouter>

  )
}

export default App
