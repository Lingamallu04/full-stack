import React, { createContext, useState, useCallback } from 'react';

export interface ConfirmationContextType {
    isOpen: boolean;
    title: string;
    message: string;
    openConfirmation: (title: string, message: string) => Promise<boolean>;
    closeConfirmation: () => void;
    confirm: () => void;
    cancel: () => void;
}

export const ConfirmationContext = createContext<ConfirmationContextType | undefined>(undefined);

export const ConfirmationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [title, setTitle] = useState('');
    const [message, setMessage] = useState('');
    const [resolvePromise, setResolvePromise] = useState<((value: boolean) => void) | null>(null);

    const openConfirmation = useCallback(
        (dialogTitle: string, dialogMessage: string): Promise<boolean> => {
            return new Promise((resolve) => {
                setTitle(dialogTitle);
                setMessage(dialogMessage);
                setResolvePromise(() => resolve);
                setIsOpen(true);
            });
        },
        []
    );

    const closeConfirmation = useCallback(() => {
        setIsOpen(false);
        setResolvePromise(null);
    }, []);

    const confirm = useCallback(() => {
        if (resolvePromise) {
            resolvePromise(true);
        }
        closeConfirmation();
    }, [resolvePromise, closeConfirmation]);

    const cancel = useCallback(() => {
        if (resolvePromise) {
            resolvePromise(false);
        }
        closeConfirmation();
    }, [resolvePromise, closeConfirmation]);

    return (
        <ConfirmationContext.Provider
            value={{
                isOpen,
                title,
                message,
                openConfirmation,
                closeConfirmation,
                confirm,
                cancel,
            }}
        >
            {children}
        </ConfirmationContext.Provider>
    );
};
