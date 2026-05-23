import Navbar from "../components/Navbar.jsx";
import {useEffect, useState} from "react";
import api from "../services/api.js";
import UserCard from "../components/UserCard.jsx";
import LoansModal from "./LoansModal.jsx";

export default function ManageUsers() {
    const [users, setUsers] = useState([]);
    const [message, setMessage] = useState(null);

    const [selectedUser, setSelectedUser] = useState(null);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const response = await api.get('admin/users');
            setUsers(response.data);
        } catch (error) {
            console.error("Error loading users", error);
        }

    }

    const handleBlock = async (userId) => {
        setMessage(null);
        try {
            const response = await api.put(`/admin/blockUser/${userId}`);
            setMessage({ type: 'success', text: "Userul cu id-ul " + response.data.id + " a fost blocat cu succes!"});
            fetchUsers();
        } catch (error) {
            setMessage({ type: 'danger', text: error.response?.data || 'Failed to block user.' });
        }
    }

    const handleUnBlock = async (userId) => {
        setMessage(null);
        try {
            const response = await api.put(`/admin/unBlockUser/${userId}`);
            setMessage({ type: 'success', text: "Userul cu id-ul " + response.data.id + " a fost deblocat cu succes!"});
            fetchUsers();
        } catch (error) {
            setMessage({ type: 'danger', text: error.response?.data || 'Failed to unblock user.' });
        }
    }

    // src/pages/ManageUsers.jsx (fragmentul de return)

    return (
        <>
            <Navbar />
            <div className="container mt-4">
                <h2 className="mb-4">Admin Dashboard: Manage Users</h2>

                {message && (
                    <div className={`alert alert-${message.type} alert-dismissible fade show shadow-sm`}>
                        {message.text}
                        <button type="button" className="btn-close" onClick={() => setMessage(null)}></button>
                    </div>
                )}

                <div className="row">
                    {users.map(user => (
                        <UserCard
                            key={user.id}
                            user={user}
                            onBlock={handleBlock}
                            onUnBlock={handleUnBlock}
                            onManageLoans={(u) => setSelectedUser(u)}
                        />
                    ))}
                </div>
            </div>

            {/* DESIGN CONDIȚIONAT: Dacă selectedUser nu e null, afișăm fereastra popup */}
            {selectedUser && (
                <LoansModal
                    user={selectedUser}
                    onClose={() => setSelectedUser(null)} // Când se închide, resetăm la null
                />
            )}
        </>
    );
}