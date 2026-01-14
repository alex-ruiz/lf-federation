import { lazy, Suspense, Component, ReactNode } from 'react';

// Error Boundary for graceful error handling
class ErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

// Lazy load components without catching errors (let Suspense/ErrorBoundary handle them)
const TracesTableStandalone = lazy(() => import('langfuseRemote/TracesTableStandalone'));
const SmartTracesTable = lazy(() => import('langfuseRemote/SmartTracesTable'));
const SmartTracesChart = lazy(() => import('langfuseRemote/SmartTracesChart'));

const LoadingSpinner = () => (
  <div className="flex items-center justify-center p-8">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
    <span className="ml-3">Loading...</span>
  </div>
);

function App() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold">Langfuse UI Federation Demo</h1>
          <p className="text-sm text-muted-foreground">
            React + Rspack + Module Federation
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Smart Traces Chart */}
          <section>
            <h2 className="text-xl font-semibold mb-4">SmartTracesChart (7 Days)</h2>
            <div className="border rounded-lg p-4 bg-card">
              <ErrorBoundary fallback={<div className="text-red-500">Failed to load SmartTracesChart. Please refresh.</div>}>
                <Suspense fallback={<LoadingSpinner />}>
                  <SmartTracesChart projectId="demo-project" />
                </Suspense>
              </ErrorBoundary>
            </div>
          </section>

          {/* Traces Table Standalone */}
          <section>
            <h2 className="text-xl font-semibold mb-4">TracesTableStandalone (Mock Data)</h2>
            <div className="border rounded-lg p-4 bg-card">
              <ErrorBoundary fallback={<div className="text-red-500">Failed to load TracesTableStandalone. Please refresh.</div>}>
                <Suspense fallback={<LoadingSpinner />}>
                  <TracesTableStandalone projectId="demo-project" limitRows={10} />
                </Suspense>
              </ErrorBoundary>
            </div>
          </section>

          {/* Smart Traces Table */}
          <section>
            <h2 className="text-xl font-semibold mb-4">SmartTracesTable (Gateway Connected)</h2>
            <div className="border rounded-lg p-4 bg-card">
              <ErrorBoundary fallback={<div className="text-red-500">Failed to load SmartTracesTable. Please refresh.</div>}>
                <Suspense fallback={<LoadingSpinner />}>
                  <SmartTracesTable projectId="demo-project" />
                </Suspense>
              </ErrorBoundary>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
