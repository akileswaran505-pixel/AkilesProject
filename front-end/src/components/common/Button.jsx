import React from 'react';
import '../../styles/components.css';

const Button = ({ children, onClick, variant = 'primary', type = 'button', className = '', disabled = false }) => {
    return (
        <button
            type={type}
            className={`btn btn-${variant} ${className}`}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    );
};

export default Button;
