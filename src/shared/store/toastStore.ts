import { create } from "zustand";

type Toast = {
    id: string;
    message: string;
};

type ToastStore = {
    toasts: Toast[];
    showToast: (message: string) => void;
    removeToast: (id: string) => void;
};

export const useToastStore = create<ToastStore>((set) => ({
    toasts: [],

    showToast: (message) => {
        const id = crypto.randomUUID();

        set((state) => ({
            toasts: [
                ...state.toasts,
                {
                    id,
                    message,
                },
            ],
        }));
        setTimeout(() => {
            set((state) => ({
                toasts: state.toasts.filter(
                    (toast) => toast.id !== id,
                ),
            }));
        }, 4000);
    },
    removeToast: (id) =>
        set((state) => ({
            toasts: state.toasts.filter(
                (toast) => toast.id !== id,
            ),
        })),
}));