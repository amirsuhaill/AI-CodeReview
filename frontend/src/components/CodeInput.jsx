import React, { useState, useEffect } from 'react';

function CodeInput({ value, onChange, onSubmit, onClear, isLoading }) {
    const [charCount, setCharCount] = useState(0);

    useEffect(() => {
        setCharCount(value.length);
    }, [value]);

    const handleKeyDown = (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
            e.preventDefault();
            onSubmit();
        }
    };

    const handleClear = () => {
        if (value.trim() && !window.confirm('Are you sure you want to clear the code?')) {
            return;
        }
        onClear();
    };

    return (
        <section className="input-section glass-card">
            <div className="section-header">
                <h2>Submit Your Code</h2>
                <p className="section-description">Paste your code below for comprehensive review and suggestions</p>
            </div>

            <div className="code-input-wrapper">
                <textarea
                    id="codeInput"
                    className="code-input"
                    placeholder={`// Paste your code here...
function example() {
    // Your code will be analyzed for:
    // ✓ Code quality & best practices
    // ✓ Performance optimization
    // ✓ Security vulnerabilities
    // ✓ Bug detection
    // ✓ Scalability improvements
    return 'Ready for review!';
}`}
                    spellCheck="false"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onKeyDown={handleKeyDown}
                />
                <div className="input-footer">
                    <span className="char-count">{charCount.toLocaleString()} character{charCount !== 1 ? 's' : ''}</span>
                    <button onClick={handleClear} className="btn-secondary">Clear</button>
                </div>
            </div>

            <button onClick={onSubmit} className="btn-primary" disabled={isLoading}>
                <svg className="btn-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M13 10V3L4 14H11L11 21L20 10L13 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>Review Code</span>
            </button>
        </section>
    );
}

export default CodeInput;
