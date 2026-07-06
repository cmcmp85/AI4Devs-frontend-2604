import React from 'react';
import { Alert, Container } from 'react-bootstrap';

type PositionErrorStateProps = {
    error: string;
};

const PositionErrorState: React.FC<PositionErrorStateProps> = ({ error }) => {
    return (
        <Container className="mt-5">
            <main>
                <Alert role="alert" variant="danger">
                    {error}
                </Alert>
            </main>
        </Container>
    );
};

export default PositionErrorState;
