import { getRandomTickesStatusEvent } from "../../../entities/ticket/api/mockTicketsApi";

export type TicketStatusEvent = ReturnType<
    typeof getRandomTickesStatusEvent
>;

export function subscribeToTicketStatusEvents(
    callback: (event: TicketStatusEvent) => void,
) {
    const interval = setInterval(() => {
        const event = getRandomTickesStatusEvent();

        callback(event);
    }, 12000)
    return () => clearInterval(interval);
}