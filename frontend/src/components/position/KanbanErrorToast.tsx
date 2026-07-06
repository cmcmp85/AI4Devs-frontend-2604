import React from 'react';
import { Toast, ToastContainer } from 'react-bootstrap';
import { KANBAN_TOAST_AUTOHIDE_MS } from './constants';

type KanbanErrorToastProps = {
    message: string | null;
    onClose: () => void;
};

const KanbanErrorToast: React.FC<KanbanErrorToastProps> = ({ message, onClose }) => {
    return (
        <>
            <div aria-live="assertive" className="visually-hidden">
                {message}
            </div>

            <ToastContainer className="p-3" position="top-center">
                <Toast
                    autohide
                    bg="danger"
                    delay={KANBAN_TOAST_AUTOHIDE_MS}
                    onClose={onClose}
                    role="alert"
                    aria-live="assertive"
                    show={message !== null}
                >
                    <Toast.Body className="text-white">{message}</Toast.Body>
                </Toast>
            </ToastContainer>
        </>
    );
};

export default KanbanErrorToast;
