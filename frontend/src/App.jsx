import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CodeInput from './components/CodeInput';
import LoadingState from './components/LoadingState';
import ErrorState from './components/ErrorState';
import ReviewResults from './components/ReviewResults';
import Toast from './components/Toast';
import { submitCodeReview } from './services/api';
import './styles/index.css';

function App() {
  const [codeInput, setCodeInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [reviewResult, setReviewResult] = useState(null);
  const [error, setError] = useState(null);
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);

  const showToastNotification = (message) => {
    setToastMessage(message);
    setShowToast(true);
  };

  const handleSubmit = async () => {
    const code = codeInput.trim();

    // Validation
    if (!code) {
      showToastNotification('Please enter some code to review');
      return;
    }

    if (code.length < 10) {
      showToastNotification('Please enter more code for a meaningful review');
      return;
    }

    // Reset states
    setIsLoading(true);
    setError(null);
    setReviewResult(null);

    try {
      const review = await submitCodeReview(code);
      setReviewResult(review);
      showToastNotification('Code review completed!');
    } catch (err) {
      if (err.message.includes('Failed to fetch') || err.message.includes('NetworkError')) {
        setError({
          title: 'Connection Error',
          message: 'Unable to connect to the server. Please make sure the backend is running on http://localhost:3000'
        });
      } else {
        setError({
          title: 'Review Failed',
          message: err.message || 'An unexpected error occurred. Please try again.'
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setCodeInput('');
    setReviewResult(null);
    setError(null);
    showToastNotification('Code cleared');
  };

  const handleRetry = () => {
    setError(null);
  };

  const handleCopy = async () => {
    if (!reviewResult) return;

    try {
      await navigator.clipboard.writeText(reviewResult);
      showToastNotification('Review copied to clipboard!');
    } catch (err) {
      console.error('Copy failed:', err);
      showToastNotification('Failed to copy to clipboard');
    }
  };

  return (
    <>
      {/* Background Gradient */}
      <div className="gradient-bg"></div>

      {/* Main Container */}
      <div className="container">
        <Header />

        <main className="main-content">
          <CodeInput
            value={codeInput}
            onChange={setCodeInput}
            onSubmit={handleSubmit}
            onClear={handleClear}
            isLoading={isLoading}
          />

          {isLoading && <LoadingState />}

          {reviewResult && !isLoading && (
            <ReviewResults
              content={reviewResult}
              onCopy={handleCopy}
            />
          )}

          {error && !isLoading && (
            <ErrorState
              title={error.title}
              message={error.message}
              onRetry={handleRetry}
            />
          )}
        </main>

        <Footer />
      </div>

      {/* Toast Notification */}
      <Toast
        message={toastMessage}
        isVisible={showToast}
        onClose={() => setShowToast(false)}
      />
    </>
  );
}

export default App;
