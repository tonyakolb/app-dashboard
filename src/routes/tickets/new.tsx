import { createFileRoute } from "@tanstack/react-router";
import { CreateTicketForm } from "../../features/tickets/create-ticket/CreateTicketForm";

export const Route = createFileRoute("/tickets/new")({
    component: CreateTicketPage,
});

function CreateTicketPage() {
    return <CreateTicketForm />
}