import type { Ticket, TicketsPage, TicketPriority } from "../model/types";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

let tickets: Ticket[] = Array.from({ length: 57 }, (_, index) => ({
    id: String(index + 1),
    title: `Ticket #${index + 1}`,
    description: `Description for ticket#${index + 1}`,
    status: index % 3 === 0 ? "Open" : index % 3 === 1 ? "In progress" : "Resolved",
    priority: index % 3 === 0 ? "High" : index % 3 === 1 ? "Medium" : "Low",
    createdAt: new Date(Date.now() - index * 60_000).toISOString(),
}));

export async function getTickets(params: {
    page: number;
    pageSize: number;
}): Promise<TicketsPage> {
    await delay(500);

    const start = (params.page - 1) * params.pageSize;
    const end = start + params.pageSize;

    return {
        items: tickets.slice(start, end),
        page: params.page,
        pageSize: params.pageSize,
        total: tickets.length,
    };
}

export function updateTicketStatusLocally(
    ticketId: string,
    status: Ticket["status"],
) {
    tickets = tickets.map((ticket) =>
        ticket.id === ticketId
            ? {
                ...ticket,
                status,
            } : ticket,
    );
}

export function getRandomTickesStatusEvent() {
    const randomTicket = tickets[Math.floor(Math.random() * tickets.length)];

    const statuses: Ticket["status"][] = [
        "Open",
        "In progress",
        "Resolved",
    ];

    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];

    updateTicketStatusLocally(
        randomTicket.id,
        randomStatus,
    );

    return {
        ticketId: randomTicket.id,
        status: randomStatus,
        title: randomTicket.title,
    };
}

export async function createTicket(input: {
    title: string;
    description: string;
    priority: TicketPriority;
}): Promise<Ticket> {
    await delay(500);

    const ticket: Ticket = {
        id: crypto.randomUUID(),
        title: input.title,
        description: input.description,
        priority: input.priority,
        status: "Open",
        createdAt: new Date().toISOString(),
    };

    tickets = [ticket, ...tickets];

    return ticket;
}