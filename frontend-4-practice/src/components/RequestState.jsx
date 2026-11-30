export default function RequestState({ loading, error, loadingText, onRetry }) {
  if (loading) return <p className="request-message" role="status">{loadingText}</p>;
  if (!error) return null;
  return (
    <div className="request-error" role="alert">
      <p className="request-error-text">{error}</p>
      <button className="retry-button" type="button" onClick={onRetry}>Попробовать снова</button>
    </div>
  );
}
