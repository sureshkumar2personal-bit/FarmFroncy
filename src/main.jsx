import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            padding: 20,
            background: '#2b160a',
            color: '#fff6dc',
            fontFamily: 'system-ui, sans-serif',
            overflow: 'auto',
            zIndex: 99999,
          }}
        >
          <h2 style={{ margin: '0 0 10px', color: '#ff8a80' }}>App Error</h2>
          <pre style={{ whiteSpace: 'pre-wrap', fontSize: 13 }}>
            {String(this.state.error?.message || this.state.error)}
            {'\n\n'}
            {String(this.state.error?.stack || '')}
          </pre>
          <button
            onClick={() => window.location.reload()}
            style={{
              marginTop: 14,
              padding: '10px 18px',
              background: '#ffd54f',
              color: '#3b1d06',
              fontWeight: 800,
              borderRadius: 10,
              border: 'none',
            }}
          >
            Reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);
