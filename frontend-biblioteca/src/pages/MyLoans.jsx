// src/pages/MyLoans.jsx
import { useState, useEffect } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';

export default function MyLoans() {
    const [loans, setLoans] = useState([]);
    const [message, setMessage] = useState(null);

    useEffect(() => {
        fetchMyLoans();
    }, []);

    const fetchMyLoans = async () => {
        try {
            const response = await api.get('/loans/my-loans');
            setLoans(response.data);
        } catch (error) {
            console.error("Error fetching loans", error);
        }
    };

    const handleReturn = async (loanId) => {
        setMessage(null);
        try {
            await api.post(`/loans/return/${loanId}`);
            setMessage({ type: 'success', text: 'Book returned successfully!' });
            fetchMyLoans();
        } catch (error) {

        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    };

    return (
        <>
            <Navbar />
            <div className="page-wrapper">

                <div className="page-header">
                    <h2 className="m-0">
                        <i className="bi bi-journal-bookmark me-2 text-primary"></i>
                        My Borrowed Books
                    </h2>
                </div>

                {message && (
                    <div className={`alert alert-${message.type} alert-dismissible fade show shadow-sm`}>
                        {message.text}
                        <button type="button" className="btn-close" onClick={() => setMessage(null)}></button>
                    </div>
                )}

                {loans.length === 0 ? (
                    <div className="alert alert-info shadow-sm border-0 d-flex align-items-center">
                        <i className="bi bi-info-circle-fill fs-4 me-3 text-info"></i>
                        <div>
                            <strong>No active loans!</strong> You haven't borrowed any books yet. Go to the Catalog to find one!
                        </div>
                    </div>
                ) : (
                    <div className="row">
                        {loans.map((loan) => (
                            <div className="col-md-3 mb-4" key={loan.id}>
                                {/* Am adăugat clasa noastră book-card pentru efectul de hover */}
                                <div className="card h-100 book-card border-0">
                                    <div className="card-body">
                                        <div className="d-flex justify-content-between align-items-start mb-2">
                                            <h5 className="card-title fw-bold text-dark mb-0">
                                                {loan.book?.title || 'Unknown Title'}
                                            </h5>
                                            <span className={`badge rounded-pill ${loan.status === 'RETURNED' ? 'bg-success' : 'bg-warning text-dark'}`}>
                                                {loan.status || 'ACTIVE'}
                                            </span>
                                        </div>
                                        <h6 className="card-subtitle mb-3 text-secondary">
                                            by {loan.book?.author || 'Unknown Author'}
                                        </h6>

                                        <hr className="text-muted opacity-25" />

                                        <div className="mb-2 text-muted small d-flex align-items-center">
                                            <i className="bi bi-calendar-check me-2 fs-6"></i>
                                            <span><strong>Borrowed:</strong> {formatDate(loan.loanDate)}</span>
                                        </div>
                                        <div className="mb-3 text-muted small d-flex align-items-center">
                                            <i className="bi bi-calendar-x me-2 fs-6 text-danger"></i>
                                            <span><strong>Due Date:</strong> <span className="text-danger fw-medium">{formatDate(loan.dueDate)}</span></span>
                                        </div>
                                    </div>

                                    <div className="card-footer book-card-footer px-3">
                                        <button
                                            className="btn btn-outline-danger w-100 fw-bold"
                                            onClick={() => handleReturn(loan.id)}
                                            disabled={loan.status === 'RETURNED'}
                                        >
                                            <i className="bi bi-arrow-return-left me-2"></i>
                                            {loan.status === 'RETURNED' ? 'Already Returned' : 'Return Book'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}