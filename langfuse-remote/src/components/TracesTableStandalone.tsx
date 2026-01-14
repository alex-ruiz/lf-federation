/**
 * Standalone TracesTable with authentic Langfuse styling
 * Uses exact same classes and structure as the original DataTable
 */
import { useMemo, useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/src/components/ui/table';
import { Badge } from '@/src/components/ui/badge';
import { cn } from '@/src/utils/tailwind';

interface TracesTableStandaloneProps {
  projectId: string;
  limitRows?: number;
}

interface MockTrace {
  id: string;
  bookmarked: boolean;
  timestamp: Date;
  name: string;
  latency: number;
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
  totalCost: number;
  environment: string;
  tags: string[];
  userId: string;
  sessionId?: string;
  level: 'DEFAULT' | 'DEBUG' | 'WARNING' | 'ERROR';
}

function generateMockTraces(count: number = 50): MockTrace[] {
  const traces: MockTrace[] = [];
  const names = ['chat-completion', 'text-generation', 'image-analysis', 'data-processing', 'api-call'];
  const environments = ['production', 'staging', 'development'];
  const users = ['user-1', 'user-2', 'user-3', 'user-4'];
  const levels: Array<'DEFAULT' | 'DEBUG' | 'WARNING' | 'ERROR'> = ['DEFAULT', 'DEBUG', 'WARNING', 'ERROR'];

  for (let i = 0; i < count; i++) {
    const inputTokens = Math.floor(Math.random() * 1000) + 100;
    const outputTokens = Math.floor(Math.random() * 500) + 50;
    const totalTokens = inputTokens + outputTokens;
    const timestamp = new Date(Date.now() - Math.random() * 86400000 * 7);

    traces.push({
      id: `trace-${i + 1}`,
      bookmarked: Math.random() > 0.7,
      timestamp,
      name: names[Math.floor(Math.random() * names.length)],
      latency: Math.random() * 5 + 0.1,
      inputTokens,
      outputTokens,
      totalTokens,
      totalCost: Math.random() * 0.05,
      environment: environments[Math.floor(Math.random() * environments.length)],
      tags: Math.random() > 0.5 ? ['production', 'important'] : ['test'],
      userId: users[Math.floor(Math.random() * users.length)],
      sessionId: Math.random() > 0.5 ? `session-${Math.floor(Math.random() * 10)}` : undefined,
      level: levels[Math.floor(Math.random() * levels.length)],
    });
  }

  return traces.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
}

function formatIntervalSeconds(seconds: number): string {
  if (seconds < 0.001) return `${(seconds * 1000000).toFixed(0)}µs`;
  if (seconds < 1) return `${(seconds * 1000).toFixed(0)}ms`;
  if (seconds < 60) return `${seconds.toFixed(2)}s`;
  return `${Math.floor(seconds / 60)}m ${(seconds % 60).toFixed(0)}s`;
}

function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-US').format(num);
}

function usdFormatter(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 4,
    maximumFractionDigits: 4,
  }).format(value);
}

export function TracesTableStandalone({ projectId, limitRows }: TracesTableStandaloneProps) {
  const [page, setPage] = useState(0);
  const pageSize = 50;

  const allTraces = useMemo(() => generateMockTraces(100), []);

  const traces = useMemo(() => {
    const data = limitRows ? allTraces.slice(0, limitRows) : allTraces;
    const start = page * pageSize;
    const end = start + pageSize;
    return data.slice(start, end);
  }, [allTraces, limitRows, page]);

  const totalCount = limitRows ? Math.min(limitRows, allTraces.length) : allTraces.length;
  const totalPages = Math.ceil(totalCount / pageSize);

  return (
    <>
      {/* Mock data banner */}
      <div className="mb-4 rounded-lg border border-yellow-200 bg-yellow-50 p-3 dark:border-yellow-900 dark:bg-yellow-950/20">
        <p className="text-sm font-medium text-yellow-900 dark:text-yellow-200">
          📊 Mock Data Mode
        </p>
        <p className="mt-1 text-xs text-yellow-700 dark:text-yellow-300">
          Displaying mock traces for project: {projectId}. Using authentic Langfuse table styling.
        </p>
      </div>

      {/* Table container - exact Langfuse structure */}
      <div className="flex w-full max-w-full flex-1 flex-col overflow-auto">
        <div className="relative min-h-full w-full overflow-auto border-t">
          <Table>
            {/* Header with sticky positioning like Langfuse */}
            <TableHeader className="sticky top-0 z-20">
              <TableRow>
                <TableHead className="h-10 w-[30px] border-b px-2">⭐</TableHead>
                <TableHead className="h-10 w-[140px] border-b px-2">Timestamp</TableHead>
                <TableHead className="h-10 w-[180px] border-b px-2">Name</TableHead>
                <TableHead className="h-10 w-[100px] border-b px-2">Latency</TableHead>
                <TableHead className="h-10 w-[120px] border-b px-2">Tokens</TableHead>
                <TableHead className="h-10 w-[100px] border-b px-2">Cost</TableHead>
                <TableHead className="h-10 w-[120px] border-b px-2">Environment</TableHead>
                <TableHead className="h-10 w-[150px] border-b px-2">Tags</TableHead>
                <TableHead className="h-10 w-[100px] border-b px-2">User</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {traces.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="h-24 text-center">
                    No traces found.
                  </TableCell>
                </TableRow>
              ) : (
                traces.map((trace) => (
                  <TableRow
                    key={trace.id}
                    className={cn(
                      "group cursor-pointer",
                      "hover:bg-muted/50",
                      "data-[state=selected]:bg-muted"
                    )}
                  >
                    {/* Bookmark column */}
                    <TableCell className="border-b px-2 py-2">
                      <span className={trace.bookmarked ? 'text-yellow-500' : 'text-muted-foreground/30'}>
                        {trace.bookmarked ? '⭐' : '☆'}
                      </span>
                    </TableCell>

                    {/* Timestamp column */}
                    <TableCell className="border-b px-2 py-2">
                      <div className="flex flex-col text-xs">
                        <span className="font-mono">
                          {trace.timestamp.toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </span>
                        <span className="font-mono text-muted-foreground">
                          {trace.timestamp.toLocaleTimeString('en-US', {
                            hour: '2-digit',
                            minute: '2-digit',
                            second: '2-digit',
                          })}
                        </span>
                      </div>
                    </TableCell>

                    {/* Name column */}
                    <TableCell className="border-b px-2 py-2">
                      <div className="flex flex-col">
                        <span className="text-sm font-medium">{trace.name}</span>
                        <span className="font-mono text-xs text-muted-foreground">{trace.id}</span>
                      </div>
                    </TableCell>

                    {/* Latency column */}
                    <TableCell className="border-b px-2 py-2">
                      <span className="font-mono text-sm">
                        {formatIntervalSeconds(trace.latency)}
                      </span>
                    </TableCell>

                    {/* Tokens column */}
                    <TableCell className="border-b px-2 py-2">
                      <div className="flex flex-col font-mono text-xs">
                        <span className="text-muted-foreground">↑ {formatNumber(trace.inputTokens)}</span>
                        <span className="text-muted-foreground">↓ {formatNumber(trace.outputTokens)}</span>
                        <span className="font-medium">Σ {formatNumber(trace.totalTokens)}</span>
                      </div>
                    </TableCell>

                    {/* Cost column */}
                    <TableCell className="border-b px-2 py-2">
                      <span className="font-mono text-sm">{usdFormatter(trace.totalCost)}</span>
                    </TableCell>

                    {/* Environment column */}
                    <TableCell className="border-b px-2 py-2">
                      <Badge variant="secondary" className="font-normal">
                        {trace.environment}
                      </Badge>
                    </TableCell>

                    {/* Tags column */}
                    <TableCell className="border-b px-2 py-2">
                      <div className="flex flex-wrap gap-1">
                        {trace.tags.map((tag) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>

                    {/* User column */}
                    <TableCell className="border-b px-2 py-2">
                      <span className="font-mono text-sm">{trace.userId}</span>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Pagination - Langfuse style */}
      {!limitRows && totalPages > 1 && (
        <div className="flex items-center justify-between border-t px-2 py-4">
          <div className="flex-1 text-sm text-muted-foreground">
            Showing {page * pageSize + 1} to {Math.min((page + 1) * pageSize, totalCount)} of {totalCount} traces
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setPage(Math.max(0, page - 1))}
              disabled={page === 0}
              className="inline-flex h-8 items-center justify-center rounded-md border border-input bg-background px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
              Previous
            </button>
            <span className="text-sm">
              Page {page + 1} of {totalPages}
            </span>
            <button
              onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
              disabled={page >= totalPages - 1}
              className="inline-flex h-8 items-center justify-center rounded-md border border-input bg-background px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default TracesTableStandalone;
