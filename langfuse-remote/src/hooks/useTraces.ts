/**
 * Data hook for fetching traces
 * This is a headless hook - UI agnostic, just returns data
 */
import { api } from '@/src/utils/api';

export interface UseTracesOptions {
  projectId: string;
  page?: number;
  limit?: number;
  orderBy?: string;
}

export function useTraces(options: UseTracesOptions) {
  const { projectId, page = 0, limit = 50, orderBy } = options;

  return api.traces.all.useQuery(
    {
      projectId,
      page,
      limit,
      ...(orderBy && { orderBy }),
    },
    {
      enabled: !!projectId,
    }
  );
}

export function useTrace(traceId: string) {
  return api.traces.byId.useQuery(
    { traceId },
    {
      enabled: !!traceId,
    }
  );
}

// Re-export for convenience
export { api };
