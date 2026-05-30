import { useEffect, useState } from "react";
import {
    getAllTickets,
    getAdminStats,
    updateTicketStatus,
    deleteTicket,
    assignTicket,
    addComment
} from "../services/ticketService";
import { Link } from "react-router-dom";

function AdminDashboard() {
    const [tickets, setTickets] = useState([]);
    const [stats, setStats] = useState({});
    const [comment, setComment] = useState("");

    const [statusFilter, setStatusFilter] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("");
    const [priorityFilter, setPriorityFilter] = useState("");

    useEffect(() => {
        fetchAdminData();
    }, []);

    const fetchAdminData = async () => {
        const ticketsResponse = await getAllTickets();
        const statsResponse = await getAdminStats();

        setTickets(ticketsResponse.data.tickets);
        setStats(statsResponse.data);
    };

    const changeStatus = async (ticketId, status) => {
        const response = await updateTicketStatus(ticketId, status);
        alert(response.data.message);
        fetchAdminData();
    };

    const handleDelete = async (ticketId) => {
        const response = await deleteTicket(ticketId);
        alert(response.data.message);
        fetchAdminData();
    };

    const handleAssign = async (ticketId) => {
        const response = await assignTicket(ticketId, 1);
        alert(response.data.message);
        fetchAdminData();
    };

    const handleComment = async (ticketId) => {
        const response = await addComment({
            ticket_id: ticketId,
            user_id: 1,
            message: comment
        });

        alert(response.data.message);
        setComment("");
    };

    const filteredTickets = tickets.filter((ticket) => {
        return (
            (statusFilter === "" || ticket[4] === statusFilter) &&
            (categoryFilter === "" || ticket[2] === categoryFilter) &&
            (priorityFilter === "" || ticket[3] === priorityFilter)
        );
    });

    return (
        <div style={{ padding: "30px" }}>

            <Link to="/dashboard">
                <button>Back to Dashboard</button>
            </Link>

            <h1>Admin Dashboard</h1>

            <h2>Statistics</h2>
            <p>Total Tickets: {stats.total_tickets}</p>
            <p>Open Tickets: {stats.open_tickets}</p>
            <p>Resolved Tickets: {stats.resolved_tickets}</p>

            <h2>Filter Tickets</h2>

            <select onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="">All Status</option>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Closed">Closed</option>
            </select>

            &nbsp;&nbsp;

            <select onChange={(e) => setCategoryFilter(e.target.value)}>
                <option value="">All Categories</option>
                <option value="IT">IT</option>
                <option value="HR">HR</option>
                <option value="Finance">Finance</option>
            </select>

            &nbsp;&nbsp;

            <select onChange={(e) => setPriorityFilter(e.target.value)}>
                <option value="">All Priority</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
            </select>

            <br /><br />

            <h2>All Tickets</h2>

            {filteredTickets.length === 0 && (
                <p>No tickets found.</p>
            )}

            {filteredTickets.map((ticket, index) => (
                <div
                    key={index}
                    className="card"
                >
                    <h3>{ticket[1]}</h3>
                    <p>Created By: {ticket[6]}</p>
                    <p>Category: {ticket[2]}</p>
                    <p>Priority: {ticket[3]}</p>
                    <p>Status: {ticket[4]}</p>
                    <p>Assigned To: {ticket[5] || "Not Assigned"}</p>

                    <button onClick={() => changeStatus(ticket[0], "In Progress")}>
                        Mark In Progress
                    </button>

                    <button onClick={() => changeStatus(ticket[0], "Resolved")}>
                        Mark Resolved
                    </button>

                    <button onClick={() => changeStatus(ticket[0], "Closed")}>
                        Mark Closed
                    </button>

                    <button onClick={() => handleAssign(ticket[0])}>
                        Assign To Admin
                    </button>

                    <button onClick={() => handleDelete(ticket[0])}>
                        Delete Ticket
                    </button>

                    <br /><br />

                    <input
                        type="text"
                        placeholder="Add comment"
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                    />

                    <button onClick={() => handleComment(ticket[0])}>
                        Add Comment
                    </button>
                </div>
            ))}
        </div>
    );
}

export default AdminDashboard;