import { Paper, Stack, Text } from "@mantine/core";
import { useToastStore } from "../store/toastStore";

export function Toasts() {
    const { toasts } = useToastStore();

    return (
        <Stack
            style={{
                position: "fixed",
                top: 20,
                right: 20,
                zIndex: 1000,
            }}>
            {toasts.map((toast) => (
                <Paper
                    key={toast.id}
                    shadow="md"
                    p="md"
                    withborder>
                    <Text>{toast.message}</Text>
                </Paper>
            ))}
        </Stack>
    );
}