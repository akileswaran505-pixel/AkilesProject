import React from 'react';
import '../../styles/components.css';

const Input = ({ label, type = 'text', name, value, onChange, placeholder, required = false, error }) => {
    return (
        <div className="form-group">
            {label && <label className="form-label" htmlFor={name}>{label}</label>}
            <input
                type={type}
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                className="form-input"
                placeholder={placeholder}
                required={required}
            />
            {error && <span className="error-message" style={{ color: 'var(--danger-color)', fontSize: '12px' }}>{error}</span>}
        </div>
    );
};

export default Input;
