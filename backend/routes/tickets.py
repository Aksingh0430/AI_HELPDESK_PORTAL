from fastapi import APIRouter
from models.ticket import TicketCreate
from db import get_connection

router = APIRouter()

@router.post("/create")
def create_ticket(ticket: TicketCreate):

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO TICKETS (
            ticket_id,
            user_id,
            title,
            description,
            category,
            priority,
            status
        )
        VALUES (
            ticket_seq.NEXTVAL,
            :1,
            :2,
            :3,
            :4,
            :5,
            'Open'
        )
    """, (
        ticket.user_id,
        ticket.title,
        ticket.description,
        ticket.category,
        ticket.priority
    ))

    conn.commit()

    cursor.close()
    conn.close()

    return {
        "message": "Ticket created successfully"
    }


@router.get("/my/{user_id}")
def get_my_tickets(user_id: int):

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT
            ticket_id,
            title,
            category,
            priority,
            status
        FROM TICKETS
        WHERE user_id = :1
    """, (user_id,))

    tickets = cursor.fetchall()

    cursor.close()
    conn.close()

    return {"tickets": tickets}


@router.get("/{ticket_id}")
def get_ticket(ticket_id: int):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT *
        FROM TICKETS
        WHERE ticket_id = :1
    """, (ticket_id,))

    ticket = cursor.fetchone()

    if not ticket:
        return {"message": "Ticket not found"}

    ticket = list(ticket)

    # Convert CLOB description to string
    if ticket[3] is not None:
        ticket[3] = ticket[3].read()

    cursor.close()
    conn.close()

    return {"ticket": ticket}

@router.delete("/{ticket_id}")
def delete_ticket(ticket_id: int):
    try:
        conn = get_connection()
        cursor = conn.cursor()

        cursor.execute("""
            DELETE FROM COMMENTS
            WHERE ticket_id = :1
        """, (ticket_id,))

        cursor.execute("""
            DELETE FROM TICKETS
            WHERE ticket_id = :1
        """, (ticket_id,))

        conn.commit()

        cursor.close()
        conn.close()

        return {
            "message": "Ticket deleted successfully"
        }

    except Exception as e:
        return {
            "message": "Delete failed",
            "error": str(e)
        }