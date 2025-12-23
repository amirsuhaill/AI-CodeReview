import React, { useEffect, useRef } from 'react';
import { formatMarkdown } from '../utils/formatMarkdown';

function ReviewResults({ content, onCopy }) {
    const resultsRef = useRef(null);

    useEffect(() => {
        if (resultsRef.current) {
            setTimeout(() => {
                resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        }
    }, [content]);

    return (
        <section ref={resultsRef} className="results-section glass-card">
            <div className="section-header">
                <h2>Review Results</h2>
                <button onClick={onCopy} className="btn-icon-only" title="Copy to clipboard">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8 4V16C8 17.1046 8.89543 18 10 18H18M8 4C8 2.89543 8.89543 2 10 2H15.1716C15.702 2 16.2107 2.21071 16.5858 2.58579L19.4142 5.41421C19.7893 5.78929 20 6.29799 20 6.82843V16C20 17.1046 19.1046 18 18 18M8 4H6C4.89543 4 4 4.89543 4 6V20C4 21.1046 4.89543 22 6 22H14C15.1046 22 16 21.1046 16 20V18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>
            </div>
            <div
                className="review-content"
                dangerouslySetInnerHTML={{ __html: formatMarkdown(content) }}
            />
        </section>
    );
}

export default ReviewResults;
