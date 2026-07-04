// ============================================
// frontend/src/components/Loading.jsx
// ============================================
import React from 'react';
import { FaFilm } from 'react-icons/fa';
import './Loading.css';

const Loading = ({ fullScreen = true }) => {
    return (
        <div className={`loading-container ${fullScreen ? 'fullscreen' : ''}`}>
            <div className="loading-content">
                <div className="loading-icon-wrapper">
                    <FaFilm className="loading-icon" />
                </div>
                <div className="loading-spinner-large">
                    <div className="spinner-ring"></div>
                    <div className="spinner-ring"></div>
                    <div className="spinner-ring"></div>
                </div>
                <p className="loading-text">Loading...</p>
            </div>
        </div>
    );
};

export default Loading;