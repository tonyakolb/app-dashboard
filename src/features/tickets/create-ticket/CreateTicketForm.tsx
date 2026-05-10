import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Select, Stack, Textarea, TextInput, Title } from "@mantine/core";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";

import { createTicket } from "../../../entities/ticket/api/mockTicketsApi";
import { useToastStore } from "../../../shared/store/toastStore";

import { createTicketSchema, type CreateTicketFormValues } from "./schema";

export function CreateTicketForm() {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const showToast = useToastStore((state) => state.showToast);

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm<CreateTicketFormValues>({
        resolver: zodResolver(createTicketSchema),
        defaultValues: {
            priority: "Medium",
        },
    });

    const priority = watch("priority");

    const mutation = useMutation({
        mutationFn: createTicket,
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ["tickets"],
            });

            showToast("Ticket created successfully");

            navigate({
                to: "/",
            });
        },
    });

    const onSubmit = (values: CreateTicketFormValues) => {
        mutation.mutate(values);
    };

    return (
        <Stack maw={520}>
            <Title order={1}>Create Ticket</Title>

            <form onSubmit={handleSubmit(onSubmit)}>
                <Stack>
                    <TextInput
                        label="Title"
                        placeholder="Enter ticket title"
                        error={errors.title?.message}
                        {...register("title")}
                    />

                    <Textarea
                        label="Description"
                        placeholder="Describe the issue"
                        minRows={4}
                        error={errors.description?.message}
                        {...register("description")}
                    />

                    <Select
                        label="Priority"
                        data={["Low", "Medium", "High"]}
                        value={priority}
                        error={errors.priority?.message}
                        onChange={(value) => {
                            if (value === "Low" || value === "Medium" || value === "High") {
                                setValue("priority", value);
                            }
                        }}
                    />

                    <Button type="submit" loading={mutation.isPending}>
                        Create
                    </Button>
                </Stack>
            </form>
        </Stack>
    );
}