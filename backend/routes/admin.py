from fastapi import APIRouter
from db import get_connection
from models.ticket import TicketAssign, CommentCreate

router = APIRouter()


@router.get("/tickets")
def get_all_tickets():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
    SELECT
    t.ticket_id,
    t.title,
    t.category,
    t.priority,
    t.status,
    t.assigned_to,
    u.name
    FROM TICKETS t
    JOIN USERS u
    ON t.user_id = u.user_id
    """)

    tickets = cursor.fetchall()

    cursor.close()
    conn.close()

    return {"tickets": tickets}


@router.put("/tickets/{ticket_id}/status")
def update_ticket_status(ticket_id: int, status: str):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        UPDATE TICKETS
        SET status = :1,
            updated_at = CURRENT_TIMESTAMP
        WHERE ticket_id = :2
    """, (status, ticket_id))

    conn.commit()

    cursor.close()
    conn.close()

    return {"message": "Ticket status updated successfully"}


@router.put("/tickets/{ticket_id}/assign")
def assign_ticket(ticket_id: int, assign_data: TicketAssign):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        UPDATE TICKETS
        SET assigned_to = :1,
            updated_at = CURRENT_TIMESTAMP
        WHERE ticket_id = :2
    """, (assign_data.assigned_to, ticket_id))

    conn.commit()

    cursor.close()
    conn.close()

    return {"message": "Ticket assigned successfully"}


@router.post("/comments")
def add_comment(comment: CommentCreate):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO COMMENTS (
            comment_id,
            ticket_id,
            user_id,
            message
        )
        VALUES (
            comment_seq.NEXTVAL,
            :1,
            :2,
            :3
        )
    """, (
        comment.ticket_id,
        comment.user_id,
        comment.message
    ))

    conn.commit()

    cursor.close()
    conn.close()

    return {"message": "Comment added successfully"}


@router.get("/stats")
def get_stats():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT COUNT(*) FROM TICKETS")
    total_tickets = cursor.fetchone()[0]

    cursor.execute("SELECT COUNT(*) FROM TICKETS WHERE status = 'Open'")
    open_tickets = cursor.fetchone()[0]

    cursor.execute("SELECT COUNT(*) FROM TICKETS WHERE status = 'Resolved'")
    resolved_tickets = cursor.fetchone()[0]

    cursor.close()
    conn.close()

    return {
        "total_tickets": total_tickets,
        "open_tickets": open_tickets,
        "resolved_tickets": resolved_tickets
    }