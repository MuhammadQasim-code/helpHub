import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Onboarding from "./pages/Onboarding";
import Dashboard from "./pages/Dashboard";
import Explore from "./pages/Explore";
import CreateRequest from "./pages/CreateRequest";
import Profile from "./pages/Profile";
import AICenter from "./pages/AICenter";
import Notifications from "./pages/Notifications";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import Leaderboard from "./pages/Leaderboard";
import RequestDetail from "./pages/RequestDetail";
import Messages from "./pages/Messages";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? <><Navbar />{children}</> : <Navigate to="/login" />;
}

function App() {
 return (
  <BrowserRouter>
    
    <div className="pt-4"> {/* Add some padding so content doesn't hide under Navbar */}
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
           <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
           <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
           <Route path="/messages" element={<ProtectedRoute><Messages /></ProtectedRoute>} />

           <Route path="/ai-center" element={<ProtectedRoute><AICenter /></ProtectedRoute>} />
           <Route path="/leaderboard" element={<ProtectedRoute><Leaderboard /></ProtectedRoute>} />
            <Route path="/request/:id" element={<ProtectedRoute><RequestDetail /></ProtectedRoute>} />  
          <Route path="/onboarding" element={<ProtectedRoute><Onboarding /></ProtectedRoute>} />
          <Route path="/explore" element={<ProtectedRoute><Explore /></ProtectedRoute>} />
          <Route path="/create" element={<ProtectedRoute><CreateRequest /></ProtectedRoute>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;