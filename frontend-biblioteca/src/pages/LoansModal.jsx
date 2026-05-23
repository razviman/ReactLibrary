import { useEffect, useState } from "react";
import api from "../services/api";

export default function LoansModal({ user, onClose }) {
    const [loans, setLoans] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            fetchUserLoans();
        }
    }, [user]);

    const fetchUserLoans = async () => {
        setLoading(true);
        try {
            const response = await api.get(`/admin/users/${user.id}/loans`);
            setLoans(response.data);
        } catch (error) {
            console.error("Error fetching user loans", error);
        }
        setLoading(false);
    };

    const handleExtend = async (loanId) => {
        try {
            await api.put(`/admin/loans/${loanId}/extend`);
            fetchUserLoans(); // Reîmprospătăm lista locală din modal
        } catch (error) {
            console.error("Failed to extend loan", error);
        }
    };

    const handleStatusChange = async (loanId, newStatus) => {
        try {
            await api.put(`/admin/loans/${loanId}/status?status=${newStatus}`);
            fetchUserLoans();
        } catch (error) {
            console.error("Failed to update status", error);
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
    };

    return (
        /* Stiluri inline pentru a forța afișarea modalului Bootstrap fără JavaScript extern */
        <div className="modal fade show d-block" System-style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex="-1">
            <div className="modal-dialog modal-lg modal-dialog-centered">
                <div className="modal-content border-0 shadow">

                    <div className="modal-header bg-primary text-white">
                        <h5 className="modal-titlefw-bold">
                            <i className="bi bi-journal-text me-2"></i>
                            Loans for {user.name}
                        </h5>
                        <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
                    </div>

                    <div className="modal-body p-4">
                        {loading ? (
                            <div className="text-center py-4">
                                <div className="spinner-border text-primary" role="status"></div>
                            </div>
                        ) : loans.length === 0 ? (
                            <div className="alert alert-info text-center m-0">
                                This user currently has no borrowed books.
                            </div>
                        ) : (
                            <div className="table-responsive">
                                <table className="table table-hover align-middle">
                                    <thead className="table-light">
                                    <tr>
                                        <th>Book Title</th>
                                        <th>Due Date</th>
                                        <th>Status</th>
                                        <th className="text-end">Actions</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    {loans.map((loan) => (
                                        <tr key={loan.id}>
                                            <td className="fw-bold">{loan.book.title}</td>
                                            <td>{formatDate(loan.dueDate)}</td>
                                            <td>
                                                    <span className={`badge ${loan.status === 'ACTIVE' ? 'bg-warning text-dark' : 'bg-success'}`}>
                                                        {loan.status}
                                                    </span>
                                            </td>
                                            <td className="text-end">
                                                <div className="btn-group btn-group-sm">
                                                    {/* Butonul de Prelungire (dezactivat dacă e deja returnat) */}
                                                    <button
                                                        className="btn btn-outline-secondary"
                                                        onClick={() => handleExtend(loan.id)}
                                                        disabled={loan.status === 'RETURNED'}
                                                        title="Extend due date by 7 days"
                                                    >
                                                        <i className="bi bi-calendar-plus"></i> +7 Days
                                                    </button>

                                                    {/* LOGICA NOUĂ: Buton Dinamic pentru Status */}
                                                    {loan.status === 'ACTIVE' ? (
                                                        <button
                                                            className="btn btn-outline-success fw-bold"
                                                            onClick={() => handleStatusChange(loan.id, 'RETURNED')}
                                                        >
                                                            <i className="bi bi-check-circle-fill me-1"></i>
                                                            Mark Returned
                                                        </button>
                                                    ) : (
                                                        <button
                                                            className="btn btn-outline-warning text-dark fw-bold"
                                                            onClick={() => handleStatusChange(loan.id, 'ACTIVE')}
                                                        >
                                                            <i className="bi bi-arrow-counterclockwise me-1"></i>
                                                            Make Active
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>

                    <div className="modal-footer bg-light">
                        <button type="button" className="btn btn-secondary fw-bold" onClick={onClose}>Close</button>
                    </div>

                </div>
            </div>
        </div>
    );
}