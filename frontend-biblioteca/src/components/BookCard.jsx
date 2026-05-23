export default function BookCard({ book, onBorrow }) {
    return (
        <div className="col-md-3 mb-4">
            <div className="card h-100 book-card">
                <div className="card-body">
                    <h5 className="card-title fw-bold text-dark">{book.title}</h5>
                    <h6 className="card-subtitle mb-3 text-secondary">by {book.author}</h6>

                    <hr className="text-muted opacity-25" />

                    <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className="badge bg-light text-dark border">
                            <i className="bi bi-tag me-1"></i>{book.category}
                        </span>
                        <span className={`badge ${book.currentStock > 0 ? 'bg-success' : 'bg-danger'}`}>
                            {book.currentStock} / {book.totalStock} left
                        </span>
                    </div>
                </div>

                <div className="card-footer book-card-footer px-3">
                    <button
                        className={`btn w-100 fw-bold ${book.currentStock === 0 ? 'btn-secondary' : 'btn-primary'}`}
                        onClick={() => onBorrow(book.id)}
                        disabled={book.currentStock === 0}
                    >
                        <i className="bi bi-bookmark-plus me-2"></i>
                        {book.currentStock === 0 ? 'Out of Stock' : 'Borrow Book'}
                    </button>
                </div>
            </div>
        </div>
    );
}