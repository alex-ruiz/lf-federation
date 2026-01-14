/**
 * API Gateway Client
 *
 * This client connects directly to an API Gateway (e.g. Kong, AWS)
 * using JWT authentication.
 */
import { createTRPCReact } from '@trpc/react-query';
import { httpBatchLink, loggerLink, TRPCLink } from '@trpc/client';
import { observable } from '@trpc/server/observable';
import superjson from 'superjson';

// --- MOCK DATA CONFIGURATION ---
const ENABLE_MOCKS = true; // Toggle this to switch between Real API and Mocks

// Helper to get access token from storage
const getAccessToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('access_token') || '';
  }
  return '';
};

// Gateway URL configuration
const getBaseUrl = () => {
  if (typeof window !== 'undefined') {
    return process.env.NEXT_PUBLIC_GATEWAY_URL || 'http://localhost:8080';
  }
  return '';
};

// Define AppRouter type as any to avoid server-side dependencies
// In production, this would be imported from your actual backend type definitions
type AppRouter = any;

/**
 * The API Gateway Client
 */
export const api = createTRPCReact<AppRouter>();

/**
 * Mock Link for local development without backend
 */
const mockLink: TRPCLink<AppRouter> = () => {
  return ({ next, op }) => {
    return observable((observer) => {
      console.log(`[MockLink] Request: ${op.path} (${op.type})`, op.input);

      // Simulate network delay
      setTimeout(() => {
        let data: any = null;

        // --- Mock: TRACES ---
        if (op.path === 'traces.all' || op.path === 'traces') {
          data = {
            traces: Array.from({ length: 10 }).map((_, i) => ({
              id: `trace-mock-${i}`,
              timestamp: new Date(Date.now() - i * 3600000).toISOString(),
              name: `Mock Trace ${i + 1}`,
              latency: Math.random() * 2,
              status: Math.random() > 0.2 ? 'SUCCESS' : 'ERROR',
              sessionId: `session-${i}`,
              release: '1.0.0',
              version: '2.0',
              userId: `user-${i}`,
              metadata: { key: 'value' },
              tags: ['mock', 'dev'],
              public: true,
              bookmarked: false,
              scores: [],
              input: { prompt: 'Hello mock' },
              output: { completion: 'Mock response' },
            })),
            meta: {
              page: 1,
              limit: 50,
              totalItems: 100,
              totalPages: 2
            }
          };
        }

        // --- Mock: DASHBOARD EXECUTE QUERY ---
        else if (op.path === 'dashboard.executeQuery') {
          // Check if this is a traces or observations query based on the input
          const query = op.input?.query;
          const isObservations = query?.view === 'observations';

          console.log('[MockLink] Dashboard query detected:', {
            view: query?.view,
            isObservations,
            dimensions: query?.dimensions,
            fromTimestamp: query?.fromTimestamp,
            toTimestamp: query?.toTimestamp
          });

          // Determine date range from query or use defaults
          const toDate = query?.toTimestamp ? new Date(query.toTimestamp) : new Date();
          const fromDate = query?.fromTimestamp ? new Date(query.fromTimestamp) : new Date(toDate.getTime() - 30 * 24 * 3600000);
          const daysDiff = Math.ceil((toDate.getTime() - fromDate.getTime()) / (24 * 3600000));
          const numDataPoints = Math.max(daysDiff, 1);

          if (isObservations && query?.dimensions?.some((d: any) => d.field === 'level')) {
            // Mock observations data with level dimension
            data = Array.from({ length: numDataPoints }).map((_, i) => {
              const date = new Date(fromDate.getTime() + i * 24 * 3600000);
              const level = i % 3 === 0 ? 'DEFAULT' : i % 3 === 1 ? 'WARNING' : 'ERROR';
              return {
                time_dimension: date.toISOString(),
                count_count: Math.floor(Math.random() * 30) + 5,
                level: level,
              };
            });
          } else {
            // Mock traces data (simple count without dimensions)
            data = Array.from({ length: numDataPoints }).map((_, i) => {
              const date = new Date(fromDate.getTime() + i * 24 * 3600000);
              return {
                time_dimension: date.toISOString(),
                count_count: Math.floor(Math.random() * 50) + 10,
              };
            });
          }

          console.log('[MockLink] Returning dashboard data:', data.length, 'items', data.slice(0, 2));
        }

        // --- Fallback types ---
        else {
          console.warn(`[MockLink] Unhandled path: ${op.path}`);
          data = {};
        }

        observer.next({
          result: {
            type: 'data',
            data: data,
          },
        });
        observer.complete();
      }, 500);
    });
  };
};


/**
 * Configuration for the tRPC client
 */
export const trpcClientConfig = {
  links: [
    loggerLink({
      enabled: (opts) =>
        process.env.NODE_ENV === 'development' ||
        (opts.direction === 'down' && opts.result instanceof Error),
    }),
    ENABLE_MOCKS
      ? mockLink
      : httpBatchLink({
        url: `${getBaseUrl()}/api/langfuse/trpc`,
        transformer: superjson, // Transformer belongs in the link in v11
        headers() {
          const token = getAccessToken();
          return {
            Authorization: token ? `Bearer ${token}` : undefined,
            'x-source': 'langfuse-remote',
          };
        },
      }),
  ],
};

// Utils expected by Langfuse
export const getPathnameWithoutBasePath = () => {
  if (typeof window !== 'undefined') return window.location.pathname;
  return '';
};

// Export simple types for compatibility
export type RouterInputs = any;
export type RouterOutputs = any;
