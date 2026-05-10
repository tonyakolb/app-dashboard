import { createFileRoute } from "@tanstack/react-router";
import { TicketsListPage } from "../pages/tickets-list/TicketsListPage";

export const Route = createFileRoute("/")({
    component: TicketsListPage,
});