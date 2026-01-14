/**
 * Data hook for fetching sessions
 */
import { api } from '@/src/utils/api';

export interface UseSessionsOptions {
  projectId: string;
  page?: number;
  limit?: number;
}

export function useSessions(options: UseSessionsOptions) {
  const { projectId, page = 0, limit = 50 } = options;

  return api.sessions.all.useQuery(
    {
      projectId,
      page,
      limit,
    },
    {
      enabled: !!projectId,
    }
  );
}

export function useSession(sessionId: string, projectId: string) {
  return api.sessions.byId.useQuery(
    { sessionId, projectId },
    {
      enabled: !!sessionId && !!projectId,
    }
  );
}
