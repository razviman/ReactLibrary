import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    if (!token) return null;

    const getUserData = () => {
        try {
            return JSON.parse(atob(token.split('.')[1]));
        } catch {
            return null;
        }
    };

    const userData = getUserData();
    const role = userData?.role;
    const email = userData?.sub;

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4 shadow">
            <div className="container-fluid px-4 px-lg-5">
                <Link className="navbar-brand fw-bold" to="/home">
                    <i className="bi bi-book-half me-2 text-primary"></i>
                    LibraryApp
                </Link>

                <div className="collapse navbar-collapse d-flex justify-content-between">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link className="nav-link" to="/home">
                                <i className="bi bi-collection me-1"></i> Catalog
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/my-loans">
                                <i className="bi bi-journal-bookmark me-1"></i> My Loans
                            </Link>
                        </li>

                        {role === 'ADMIN' && (
                            <li className="nav-item">
                                <Link className="nav-link text-warning fw-bold" to="/managebooks">
                                    <i className="bi bi-gear-fill me-1"></i> Manage books
                                </Link>
                            </li>
                        )}

                        {role === 'ADMIN' && (
                            <li className="nav-item">
                                <Link className="nav-link text-warning fw-bold" to="/manageusers">
                                    <i className="bi bi-gear-fill me-1"></i> Manage users
                                </Link>
                            </li>
                        )}
                    </ul>

                    <div className="d-flex align-items-center">
                        <div className="text-light me-4 d-flex align-items-center">
                            <i className="bi bi-person-circle fs-4 me-2 text-info"></i>
                            <span className="fw-medium">{email}</span>
                        </div>
                        <button className="btn btn-danger btn-sm fw-bold shadow-sm" onClick={handleLogout}>
                            <i className="bi bi-box-arrow-right me-1"></i> Logout
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}