export type TicketStatus = "Open" | "In progress" | "Resolved";
export type TicketPriority = "Low" | "Medium" | "High";

export type Ticket = {
    id: string;
    title: string;
    description: string;
    status: TicketStatus;
    priority: TicketPriority;
    createdAt: string;
};

export type TicketsPage = {
    items: Ticket[];
    page: number;
    pageSize: number;
    total: number;
};