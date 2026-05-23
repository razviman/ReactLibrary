import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import MyLoans from './pages/MyLoans';
import ManageBooks from './pages/ManageBooks';
import ProtectedRoute from './components/ProtectRoute';
import "./styles/custom-style.css"
import ManageUsers from "./pages/ManageUsers.jsx";

function App() {
    return (
        <Router>
            <Routes>
                {/*redirect by default*/}
                <Route path="/" element={<Navigate to="/login" />} />

                {/* Rute Publice  */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Rute Protejate  */}
                <Route
                    path="/home"
                    element={
                        <ProtectedRoute>
                            <Home />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/my-loans"
                    element={
                        <ProtectedRoute>
                            <MyLoans />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/managebooks"
                    element={
                        <ProtectedRoute>
                            <ManageBooks />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/manageusers"
                    element={
                    <ProtectedRoute>
                        <ManageUsers />
                    </ProtectedRoute>
                    }
                    />
            </Routes>
        </Router>
    );
}

export default App;