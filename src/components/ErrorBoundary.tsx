import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  public state: State = { hasError: false, message: '' };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message || 'An unexpected error occurred.' };
  }

  public componentDidCatch(error: Error) {
    console.error('Application ErrorBoundary caught:', error);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#f6f6f3] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-[#e4e2dc] p-10 text-center">
            <h1 className="font-serif text-3xl text-[#171921] mb-3">Display Interrupted</h1>
            <p className="text-sm text-[#5a5d68] leading-relaxed mb-6">{this.state.message}</p>
            <button
              type="button"
              onClick={() => window.location.assign('/')}
              className="px-6 py-2.5 bg-[#171921] text-white text-xs tracking-[0.16em] uppercase hover:bg-[#2a2d3a] transition-colors"
            >
              Return Home
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
