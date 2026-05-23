// src/components/UserCard.jsx
export default function UserCard({ user, onBlock, onUnBlock, onManageLoans }) {
    const isBlocked = user.status;

    return (
        <div className="col-md-4 mb-4">
            <div className={`card h-100 shadow-sm border-0 ${isBlocked ? 'border-start border-danger border-4' : ''}`}>
                <div className="card-body p-4">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h5 className="card-title fw-bold m-0 text-truncate">{user.name}</h5>
                        <span className={`badge rounded-pill ${isBlocked ? 'bg-danger' : 'bg-success'}`}>
                            {isBlocked ? 'Blocked' : 'Active'}
                        </span>
                    </div>
                    <h6 className="card-subtitle mb-3 text-muted text-truncate">
                        <i className="bi bi-envelope-at me-2"></i>{user.email}
                    </h6>
                    <div className="card-text small bg-light p-2 rounded d-inline-block">
                        <i className="bi bi-shield-lock me-2 text-primary"></i>
                        Role: <span className="fw-bold">{user.role}</span>
                    </div>
                </div>

                {/* Secțiunea de butoane din subsol */}
                <div className="card-footer bg-white border-top-0 px-4 pb-4 d-flex gap-2">
                    {/* Butonul de Block/Unblock */}
                    <button
                        onClick={() => isBlocked ?  onUnBlock(user.id) : onBlock(user.id)}
                        className={`btn btn-sm fw-bold flex-grow-1 ${isBlocked ? 'btn-outline-success' : 'btn-outline-danger'}`}
                    >
                        {isBlocked ? 'Unblock' : 'Block'}
                    </button>

                    {/* BUTONUL NOU: Deschide modalul de împrumuturi */}
                    <button
                        onClick={() => onManageLoans(user)}
                        className="btn btn-sm btn-outline-primary fw-bold flex-grow-1"
                    >
                        <i className="bi bi-book me-1"></i> Loans
                    </button>
                </div>
            </div>
        </div>
    );
}