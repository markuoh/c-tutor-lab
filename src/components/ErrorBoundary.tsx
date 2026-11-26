import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#0B0F17] text-slate-100 p-6">
          <div className="max-w-md w-full rounded-xl border border-[#232E42] bg-[#131A26] p-6 space-y-4">
            <h1 className="font-display text-lg font-bold text-slate-50">
              Si è verificato un errore imprevisto
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Ricarica la pagina o torna alla schermata iniziale. I tuoi progressi salvati
              nel browser sono al sicuro.
            </p>
            <button
              type="button"
              onClick={() => {
                window.location.hash = 'dashboard';
                this.setState({ hasError: false });
              }}
              className="rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-sky-400 cursor-pointer"
            >
              Torna alla panoramica
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
