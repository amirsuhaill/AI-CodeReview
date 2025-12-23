import React from 'react';

function LoadingState() {
    return (
        <div className="loading-state">
            <div className="loading-spinner"></div>
            <p className="loading-text">Analyzing your code...</p>
            <p className="loading-subtext">Our AI is reviewing your code for quality, performance, and best practices</p>
        </div>
    );
}

export default LoadingState;
