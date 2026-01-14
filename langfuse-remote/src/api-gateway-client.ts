/**
 * API Gateway Client
 *
 * This client connects directly to an API Gateway (e.g. Kong, AWS)
 * using JWT authentication.
 */
import { createTRPCReact } from '@trpc/react-query';
import { httpBatchLink, loggerLink } from '@trpc/client';
import superjson from 'superjson';
import { type inferRouterInputs, type inferRouterOutputs } from '@trpc/server';

// Helper to get access token from storage
// In a real app, this might come from an Auth Provider hook
const getAccessToken = () => {
  if (typeof window !== 'undefined') {
    // Example: Reading from localStorage where your Auth provider stores it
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

// Mock Router type to satisfy tRPC constraints without importing @trpc/server
// We must explicitly define properties to avoid 'any' colliding with reserved words like 'Provider'
interface AppRouter {
  _def: any;
  createCaller: any;
  traces: any;
  projects: any;
  models: any;
  annotationQueueItems: any;
}

/**
 * The API Gateway Client
 */
export const api = createTRPCReact<AppRouter>();

/**
 * Direct API client for usage outside hooks
 */
export const directApi = {
  // Mock implementations if needed, or real ones
  example: () => console.log('Direct API call'),
};

/**
 * Configuration for the tRPC client
 * Used by the wrapping Provider
 */
export const trpcClientConfig = {
  links: [
    loggerLink({
      enabled: (opts) =>
        process.env.NODE_ENV === 'development' ||
        (opts.direction === 'down' && opts.result instanceof Error),
    }),
    httpBatchLink({
      url: `${getBaseUrl()}/api/langfuse/trpc`, // Matches Gateway route
      transformer: superjson, // Transformer lives here in v10/v11
      headers() {
        const token = getAccessToken();
        return {
          // JWT Authentication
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

export type RouterInputs = inferRouterInputs<AppRouter>;
export type RouterOutputs = inferRouterOutputs<AppRouter>;
