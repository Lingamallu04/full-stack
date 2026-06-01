import { useContext } from 'react';
import { ConfirmationContext, ConfirmationContextType } from '../context/ConfirmationContext';

export const useConfirmation = (): ConfirmationContextType => {
    const context = useContext(ConfirmationContext);
    if (!context) {
        throw new Error('useConfirmation must be used within ConfirmationProvider');
    }
    return context;
};
