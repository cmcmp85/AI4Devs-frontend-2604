import React from 'react';
import { useParams } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import { usePositionBoard } from '../../hooks/usePositionBoard';
import PositionErrorState from './PositionErrorState';
import PositionHeader from './PositionHeader';
import PositionKanban from './PositionKanban';
import PositionLoadingState from './PositionLoadingState';

const Position: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const board = usePositionBoard(id);

    if (board.status === 'loading') {
        return <PositionLoadingState />;
    }

    if (board.status === 'error') {
        return <PositionErrorState error={board.error} />;
    }

    return (
        <Container className="mt-5">
            <main>
                <PositionHeader positionName={board.positionName} />
                <section aria-labelledby="kanban-heading">
                    <h2 id="kanban-heading" className="visually-hidden">
                        Proceso de selección
                    </h2>
                    <PositionKanban
                        interviewFlow={board.interviewFlow}
                        candidates={board.candidates}
                        onMoveStage={board.moveCandidate}
                        toastMessage={board.toastMessage}
                        onClearToast={board.clearToast}
                    />
                </section>
            </main>
        </Container>
    );
};

export default Position;
