import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an unhandled client-side crash:', error, errorInfo);
    // Here we can also report to monitoring systems like Sentry if configured
    if (window.Sentry) {
      window.Sentry.captureException(error, { extra: errorInfo });
    }
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-slate-900 text-white p-6">
          <div className="max-w-md w-full text-center space-y-6 bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-2xl">
            <div className="flex justify-center">
              <div className="w-20 h-20 bg-orange-500/10 rounded-full flex items-center justify-center border border-orange-500/20">
                <span className="text-orange-500 text-4xl font-bold" aria-hidden="true">!</span>
              </div>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight">System Interruption</h1>
            <p className="text-slate-400 text-sm leading-relaxed">
              We encountered an unexpected rendering anomaly. The operation has been safely halted to preserve data integrity.
            </p>
            <div className="bg-slate-950 p-4 rounded-lg text-left overflow-x-auto max-h-32 text-xs font-mono text-orange-400 border border-slate-900">
              {this.state.error?.toString() || 'Unknown runtime anomaly.'}
            </div>
            <button
              onClick={this.handleReset}
              className="w-full py-3 bg-orange-500 hover:bg-orange-600 active:scale-95 transition-transform text-white font-medium rounded-xl shadow-lg shadow-orange-500/20 focus:outline-none focus:ring-2 focus:ring-orange-500"
              aria-label="Reload and return to homepage"
            >
              Restart Application
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
