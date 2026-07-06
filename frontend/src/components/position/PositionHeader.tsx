import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'react-bootstrap-icons';

type PositionHeaderProps = {
    positionName: string;
};

const PositionHeader: React.FC<PositionHeaderProps> = ({ positionName }) => {
    return (
        <header className="d-flex align-items-center mb-4">
            <nav aria-label="Navegación de la posición" className="me-3">
                <Link to="/positions" className="text-decoration-none text-dark d-inline-flex align-items-center">
                    <ArrowLeft size={24} aria-hidden="true" />
                    <span className="visually-hidden">Volver al listado de posiciones</span>
                </Link>
            </nav>
            <h1 className="h2 mb-0">{positionName}</h1>
        </header>
    );
};

export default PositionHeader;
