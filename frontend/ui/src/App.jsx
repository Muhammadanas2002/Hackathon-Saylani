import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/login';
import Register from './pages/register';
import Dashboard from './pages/dashboard';
import UploadReport from './pages/uploadreport';
import ReportDetails from './pages/reportdetails';
import Vitals from './pages/vitals';
import ProtectedRoute from './components/protectroute';
import LandingPage from "./pages/landing"


function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* <Route path="/" element={<Login />} /> */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/upload" element={<ProtectedRoute><UploadReport /></ProtectedRoute>} />
        <Route path="/report/:id" element={<ProtectedRoute><ReportDetails /></ProtectedRoute>} />
        <Route path="/vitals" element={<ProtectedRoute><Vitals /></ProtectedRoute>} />
        <Route path="/" element={<LandingPage />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;