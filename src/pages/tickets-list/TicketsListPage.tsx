import { useQuery } from "@tanstack/react-query";
import { useState, useMemo } from "react";
import { getTickets } from "../../entities/ticket/api/mockTicketsApi";

import { Button, Group, Loader, Stack, Text, Title } from "@mantine/core";
import { MantineReactTable, useMantineReactTable, type MRT_ColumnDef, } from "mantine-react-table";

import dayjs from "dayjs";

import type { Ticket } from "../../entities/ticket/model/types";
import { useTicketStatusSocket } from "../../features/tickets/realtime/useTicketStatusSocket";

export function TicketsListPage() {
    useTicketStatusSocket();

    const [page, setPage] = useState(1);
    const pageSize = 10;

    const { data, isLoading, isFetching } = useQuery({
        queryKey: ["tickets", page, pageSize],
        queryFn: () => getTickets({ page, pageSize }),
    });

    const columns = useMemo<MRT_ColumnDef<Ticket>[]>(
        () => [
            {
                accessorKey: "id",
                header: "ID",
            },
            {
                accessorKey: "title",
                header: "Title",
            },
            {
                accessorKey: "status",
                header: "Status",
            },
            {
                accessorKey: "priority",
                header: "Priority",
            },
            {
                accessorKey: "createdAt",
                header: "Created At",
                Cell: ({ cell }) =>
                    dayjs(cell.getValue<string>()).format("DD.MM.YYYY HH:mm"),
            },
        ],
        [],
    );

    const table = useMantineReactTable({
        columns,
        data: data?.items ?? [],
        state: {
            isLoading,
            showProgressBars: isFetching,
        },
        enablePagination: false,
    });

    if (isLoading) {
        return (
            <Group position="center" mt="xl">
                <Loader />
            </Group>
        )
    }

    return (
        <Stack p="md">
            <Title order={1}>Tickets Dashboard</Title>

            <MantineReactTable table={table} />

            <Group position="apart">
                <Button
                    disabled={page === 1}
                    onClick={() => setPage(page - 1)}
                    variant="outline"
                >
                    Previous
                </Button>

                <Text>Page {page}</Text>

                <Button
                    disabled={!data || page * pageSize >= data.total}
                    onClick={() => setPage(page + 1)}
                >
                    Next
                </Button>
            </Group>
        </Stack>
    );
}