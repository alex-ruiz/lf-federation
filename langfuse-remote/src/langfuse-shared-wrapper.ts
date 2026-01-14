/**
 * Wrapper for @langfuse/shared that adds missing exports
 */

// Re-export everything from the original package
export * from '../../vendor/langfuse/packages/shared/src/index.ts';

// Add missing exports that the web code expects
export { ScoreConfigDataType } from './langfuse-shims';
export type { ScoreConfigDataType as ScoreConfigDataTypeType } from './langfuse-shims';
