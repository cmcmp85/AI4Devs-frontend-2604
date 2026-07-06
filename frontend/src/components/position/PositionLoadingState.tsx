import React from 'react';
import { Container, Spinner } from 'react-bootstrap';

const PositionLoadingState: React.FC = () => {
    return (
        <Container className="mt-5">
            <main aria-busy="true" aria-live="polite" className="text-center">
                <Spinner animation="border" role="status">
                    <span className="visually-hidden">Cargando...</span>
                </Spinner>
                <p className="mt-3 mb-0">Cargando posición...</p>
            </main>
        </Container>
    );
};

export default PositionLoadingState;
