/**
 * Smart Traces Table
 *
 * This component wraps the authentic Langfuse TracesTable with:
 * 1. A local QueryClient (for independent data fetching)
 * 2. An API Gateway connected tRPC Client (with JWT auth)
 * 3. A QueryParamProvider (to handle URL state without Next.js)
 */
import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { QueryParamProvider } from 'use-query-params';
import { WindowHistoryAdapter } from 'use-query-params/adapters/window';
import { BrowserRouter } from 'react-router-dom';

import { api, trpcClientConfig } from '../api-gateway-client';

// Indirect import via aliases to the real Langfuse component
// @ts-ignore - Types might be loose due to aliasing
import TracesTable from '@/src/components/table/use-cases/traces';

// Import globals to ensure Tailwind works
import '@/src/styles/globals.css';

interface SmartTracesTableProps {
  projectId: string;
  // Allows parent to pass a token if they have one,
  // though client picks it up from storage too
  accessToken?: string;
  jwt?: string;
}

export const SmartTracesTable = (props: SmartTracesTableProps) => {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
        retry: false,
      },
    },
  }));

  const [trpcClient] = useState(() => api.createClient(trpcClientConfig));

  return (
    <api.Provider client={trpcClient} queryClient={queryClient}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <QueryParamProvider adapter={WindowHistoryAdapter}>
            <div className="langfuse-remote-embedded flex flex-col h-full w-full bg-background text-foreground">
               <div className="p-4 border-b">
                 <h2 className="text-lg font-semibold">Remote Traces (Gateway Mode)</h2>
                 <p className="text-sm text-muted-foreground">
                   Connected directly to Gateway • JWT Auth
                 </p>
               </div>
               <div className="flex-1 overflow-auto p-4">
                 <TracesTable projectId={props.projectId} />
               </div>
            </div>
          </QueryParamProvider>
        </BrowserRouter>
      </QueryClientProvider>
    </api.Provider>
  );
};

export default SmartTracesTable;
