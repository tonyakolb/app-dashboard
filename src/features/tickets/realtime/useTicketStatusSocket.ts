import { useEffect } from "react";
import { QueryClient, useQueryClient } from "@tanstack/react-query";
import { subscribeToTicketStatusEvents } from "./mockSocket";
import type { TicketsPage } from "../../../entities/ticket/model/types";
import { useToastStore } from "../../../shared/store/toastStore";

export function useTicketStatusSocket() {
    const queryClient = useQueryClient();

    const showToast = useToastStore(
        (state) => state.showToast,
    );

    useEffect(() => {
        return subscribeToTicketStatusEvents(
            (event) => {
                queryClient.setQueriesData<TicketsPage>(
                    {
                        queryKey: ["tickets"],
                    },

                    (oldData) => {
                        if (!oldData) return oldData;

                        return {
                            ...oldData,

                            items: oldData.items.map((ticket) =>
                                ticket.id === event.ticketId
                                    ? {
                                        ...ticket,
                                        status: event.status,
                                    }
                                    : ticket,
                            ),
                        };
                    },
                );
                showToast(
                    `Ticket "${event.title}" changed status to ${event.status}`,
                );
            },
        );
    }, [QueryClient, showToast])
}