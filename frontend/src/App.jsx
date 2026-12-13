import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import ProtectedRoute from './components/ProtectedRoute'
import DashboardLayout from './layouts/DashboardLayout'
import MesSites from './pages/client/MesSites'
import SignalerPanne from "./pages/client/SignalerPanne";
import MesInterventions from "./pages/client/MesInterventions";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute roles={["client"]} />} >
          <Route path="/client" element={<DashboardLayout />}>
            <Route index element={<h1>Client Dashboard</h1>} />
            <Route path="sites" element={<MesSites />} />
            <Route path="interventions" element={<MesInterventions />} />
            <Route path="signaler" element={<SignalerPanne />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute roles={["technicien"]} />} >
          <Route path="/technicien" element={<DashboardLayout />} >
            <Route
              index
              element={<h1>Technicien Dashboard</h1>}
            />
            <Route
              path="proches"
              element={<h1>Interventions Proches</h1>}
            />
            <Route
              path="missions"
              element={<h1>Mes Missions</h1>}
            />
          </Route>
        </Route>

      </Routes>
    </BrowserRouter>

  )
}

export default App
