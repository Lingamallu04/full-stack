import React from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
    Button,
} from '@mui/material';
import { useConfirmation } from '../hooks/useConfirmation';

export const ConfirmationDialog: React.FC = () => {
    const { isOpen, title, message, confirm, cancel } = useConfirmation();

    return (
        <Dialog open={isOpen} onClose={cancel}>
            <DialogTitle sx={{ fontWeight: 'bold' }}>{title}</DialogTitle>
            <DialogContent>
                <DialogContentText>{message}</DialogContentText>
            </DialogContent>
            <DialogActions>
                <Button onClick={cancel} variant="outlined">
                    No
                </Button>
                <Button onClick={confirm} variant="contained" color="error">
                    Yes
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default ConfirmationDialog;
