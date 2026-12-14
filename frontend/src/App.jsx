import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import ProtectedRoute from './components/ProtectedRoute'
import DashboardLayout from './layouts/DashboardLayout'
import MesSites from './pages/client/MesSites'
import SignalerPanne from "./pages/client/SignalerPanne";
import MesInterventions from "./pages/client/MesInterventions";
import InterventionDetail from './pages/client/InterventionDetail'
import MesMissions from "./pages/technicien/MesMissions";
import InterventionsProches from "./pages/technicien/InterventionsProches";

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
            <Route path="interventions/:id" element={<InterventionDetail />} />
            <Route path="signaler" element={<SignalerPanne />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute roles={["technicien"]} />} >
          <Route path="/technicien" element={<DashboardLayout />} >
            <Route
              index
              element={<h1>Technicien Dashboard</h1>}
            />
            <Route path="proches" element={<InterventionsProches />} />
            <Route path="missions" element={<MesMissions />} />
            <Route path="missions/:id" element={<InterventionDetail />}/>
          </Route>
        </Route>

      </Routes>
    </BrowserRouter>

  )
}

export default App
