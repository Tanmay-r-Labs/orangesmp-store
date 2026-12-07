import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

/**
 * Catches unexpected runtime errors on older mobile browsers or corrupt localStorage
 * so users never hit an unrecoverable blank screen.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'Unexpected display error',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('OrangeSMP ErrorBoundary caught:', error, info);
  }

  private handleResetAndReload = () => {
    try {
      localStorage.removeItem('orangesmp_cart');
      localStorage.removeItem('orangesmp_ign');
      localStorage.removeItem('orangesmp_discord');
      localStorage.removeItem('orangesmp_currency');
    } catch {
      // ignore storage restrictions
    }
    window.location.replace('/');
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            background: '#0a0c12',
            color: '#f6f7fb',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            fontFamily: 'system-ui, -apple-system, sans-serif',
          }}
        >
          <div
            style={{
              maxWidth: '420px',
              width: '100%',
              background: '#131622',
              border: '1px solid #2c334a',
              borderRadius: '14px',
              padding: '22px',
              textAlign: 'center',
            }}
          >
            <h1 style={{ margin: '0 0 8px', fontSize: '1.25rem', color: '#ff8524' }}>
              Unable to load OrangeSMP Store
            </h1>
            <p style={{ margin: '0 0 14px', fontSize: '0.88rem', color: '#a8b0c4', lineHeight: 1.5 }}>
              Your browser ran into a temporary loading issue ({this.state.errorMessage}).
            </p>
            <button
              type="button"
              onClick={this.handleResetAndReload}
              style={{
                padding: '10px 18px',
                borderRadius: '8px',
                border: '1px solid #ffb36b',
                background: '#ff6b00',
                color: '#140700',
                fontWeight: 800,
                fontSize: '0.88rem',
                cursor: 'pointer',
              }}
            >
              Reset Cache &amp; Reload
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
