
import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';

import { api, trpcClientConfig } from '../api-gateway-client';

// @ts-ignore - Indirect import
import { TracesAndObservationsTimeSeriesChart } from '@/src/features/dashboard/components/TracesTimeSeriesChart';
import '@/src/styles/globals.css';

interface SmartTracesChartProps {
  projectId: string;
}

export const SmartTracesChart = (props: SmartTracesChartProps) => {
  const [queryClient] = useState(() => new QueryClient());
  const [trpcClient] = useState(() => api.createClient(trpcClientConfig));

  // Defaults for the chart
  const to = new Date();
  const from = new Date(to.getTime() - 7 * 24 * 60 * 60 * 1000); // 7 days ago

  return (
    <api.Provider client={trpcClient} queryClient={queryClient}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <div className="langfuse-remote-embedded w-full bg-background text-foreground p-4">
             <TracesAndObservationsTimeSeriesChart
                projectId={props.projectId}
                globalFilterState={[]}
                fromTimestamp={from}
                toTimestamp={to}
                agg="last30Days"
             />
          </div>
        </BrowserRouter>
      </QueryClientProvider>
    </api.Provider>
  );
};

export default SmartTracesChart;
