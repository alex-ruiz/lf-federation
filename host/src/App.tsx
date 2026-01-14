import { lazy, Suspense } from 'react';

const TracesTableStandalone = lazy(() => import('langfuseRemote/TracesTableStandalone').catch(() => ({ default: () => <div>TracesTableStandalone not available</div> })));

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
          {/* Traces Table Standalone */}
          <section>
            <h2 className="text-xl font-semibold mb-4">TracesTableStandalone (Mock Data)</h2>
            <div className="border rounded-lg p-4 bg-card">
              <Suspense fallback={<LoadingSpinner />}>
                <TracesTableStandalone projectId="demo-project" limitRows={10} />
              </Suspense>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}

export default App;
