import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProv } from './context/AuthContext.jsx'
import App from './App.jsx'
import { Toaster,  } from 'sonner'

const queryClient = new QueryClient();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProv>
        <App />
        <Toaster richColors  />
      </AuthProv>
    </QueryClientProvider>
  </StrictMode>,
)
