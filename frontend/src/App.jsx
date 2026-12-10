import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute role={["client"]} />} >
          <Route path="/client" element={<h1>client Dashboard</h1>} />
        </Route>

        <Route element={<ProtectedRoute role={["technicien"]} />} >
          <Route path="/technicien" element={<h1>technicien Dashboard</h1>} />
        </Route>

      </Routes>
    </BrowserRouter>

  )
}

export default App
