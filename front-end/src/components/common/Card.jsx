import React from 'react';
import '../../styles/components.css';

const Card = ({ children, className = '', title }) => {
    return (
        <div className={`card ${className}`}>
            {title && <h3 style={{ marginBottom: '16px', fontSize: '18px' }}>{title}</h3>}
            {children}
        </div>
    );
};

export default Card;
