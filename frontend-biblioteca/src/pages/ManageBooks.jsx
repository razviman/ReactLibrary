import { useState } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';

// 1. Definim lista de categorii în afara componentei (ca să nu se re-creeze la fiecare randare)
const BOOK_CATEGORIES = [
    "FICTION",
    "SCIENCE_FICTION",
    "FANTASY",
    "MYSTERY",
    "HISTORY",
    "BIOGRAPHY",
    "PROGRAMMING",
    "SCIENCE"
];

export default function ManageBooks() {
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [category, setCategory] = useState(''); // Rămâne la fel
    const [totalStock, setTotalStock] = useState(1);

    const [message, setMessage] = useState(null);

    const handleAddBook = async (e) => {
        e.preventDefault();
        setMessage(null);

        try {
            await api.post('/books/add', {
                title: title,
                author: author,
                category: category,
                totalStock: parseInt(totalStock)
            });

            setMessage({ type: 'success', text: 'Book added successfully to the catalog!' });

            setTitle('');
            setAuthor('');
            setCategory(''); // Resetează selecția după adăugare
            setTotalStock(1);

        } catch (error) {
            setMessage({ type: 'danger', text: error.response?.data || 'Failed to add book.' });
        }
    };

    return (
        <>
            <Navbar />
            <div className="container mt-4">
                <div className="row justify-content-center">
                    <div className="col-md-6">
                        <div className="card shadow border-warning">
                            <div className="card-header bg-warning text-dark">
                                <h4 className="mb-0">Add New Book (Admin Only)</h4>
                            </div>
                            <div className="card-body p-4">

                                {message && (
                                    <div className={`alert alert-${message.type}`}>{message.text}</div>
                                )}

                                <form onSubmit={handleAddBook}>
                                    <div className="mb-3">
                                        <label className="form-label">Book Title</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={title}
                                            onChange={(e) => setTitle(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Author</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={author}
                                            onChange={(e) => setAuthor(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="row">

                                        {/* 2. AICI AM MODIFICAT: Am transformat input-ul în select */}
                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">Category</label>
                                            <select
                                                className="form-select"
                                                value={category}
                                                onChange={(e) => setCategory(e.target.value)}
                                                required
                                            >
                                                <option value="" disabled>-- Select Category --</option>
                                                {BOOK_CATEGORIES.map((cat, index) => (
                                                    <option key={index} value={cat}>
                                                        {cat.replace('_', ' ')}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="col-md-6 mb-3">
                                            <label className="form-label">Total Stock</label>
                                            <input
                                                type="number"
                                                className="form-control"
                                                min="1"
                                                value={totalStock}
                                                onChange={(e) => setTotalStock(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <button type="submit" className="btn btn-warning w-100 fw-bold mt-3">
                                        Save Book to Catalog
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}