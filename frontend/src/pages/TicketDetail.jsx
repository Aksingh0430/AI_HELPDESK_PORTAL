import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getTicketById } from "../services/ticketService";

function TicketDetail() {
    const { id } = useParams();
    const [ticket, setTicket] = useState(null);

        useEffect(() => {
        fetchTicket();
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }, []);

    const fetchTicket = async () => {
        const response = await getTicketById(id);
        setTicket(response.data.ticket);
    };

    return (
        <div style={{ padding: "30px" }}>
            <Link to="/tickets">
                <button>Back to My Tickets</button>
            </Link>

            <h1>Ticket Detail</h1>

            {ticket && (
                <div
                    className="card"
                >
                    <p><b>Ticket ID:</b> {ticket[0]}</p>
                    <p><b>User ID:</b> {ticket[1]}</p>
                    <p><b>Title:</b> {ticket[2]}</p>
                    <p><b>Description:</b> {ticket[3]}</p>
                    <p><b>Category:</b> {ticket[4]}</p>
                    <p><b>Priority:</b> {ticket[5]}</p>
                    <p><b>Status:</b> {ticket[6]}</p>
                    <p><b>Assigned To:</b> {ticket[7] || "Not Assigned"}</p>
                </div>
            )}
        </div>
    );
}

export default TicketDetail;