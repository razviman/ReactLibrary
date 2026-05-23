import { useState, useEffect } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';
import BookCard from '../components/BookCard';

export default function Home() {
    const [books, setBooks] = useState([]);
    const [message, setMessage] = useState(null);

    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchBooks();
    }, []);

    const fetchBooks = async () => {
        try {
            const response = await api.get('/books');
            setBooks(response.data);
        } catch (error) {
            console.error("Error fetching books", error);
        }
    };

    const handleBorrow = async (bookId) => {
        setMessage(null);
        try {
            await api.post(`/loans/borrow/${bookId}`);
            setMessage({ type: 'success', text: 'Book borrowed successfully!' });
            fetchBooks();
        } catch (error) {
            setMessage({ type: 'danger', text: error.response?.data || 'Failed to borrow book.' });
        }
    };

    const filteredBooks = books.filter(book =>
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <>
            <Navbar />
            <div className="page-wrapper container mt-4">

                <div className="page-header mb-4 d-flex justify-content-between align-items-center">
                    <h2 className="m-0">
                        <i className="bi bi-bookshelf me-2 text-primary"></i>
                        Library Catalog
                    </h2>

                    <div className="input-group w-25 shadow-sm">
                        <span className="input-group-text bg-white border-end-0">
                            <i className="bi bi-search text-muted"></i>
                        </span>
                        <input
                            type="text"
                            className="form-control border-start-0"
                            placeholder="Search title or author..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {message && (
                    <div className={`alert alert-${message.type} alert-dismissible fade show shadow-sm`}>
                        {message.text}
                        <button type="button" className="btn-close" onClick={() => setMessage(null)}></button>
                    </div>
                )}

                <div className="row">
                    {filteredBooks.length > 0 ? (
                        filteredBooks.map((book) => (
                            <BookCard key={book.id} book={book} onBorrow={handleBorrow} />
                        ))
                    ) : (
                        <div className="col-12">
                            <div className="alert alert-light text-center border">
                                <i className="bi bi-emoji-frown fs-4 d-block mb-2 text-muted"></i>
                                Nu am găsit nicio carte care să se potrivească cu "<strong>{searchTerm}</strong>".
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}