/**
 * Shims for missing or incompatible Langfuse exports
 * This file provides compatibility layers for vendored Langfuse code
 */

// ScoreConfigDataType doesn't exist in the shared package
// The web code expects it, but it should be ScoreDataTypeEnum
export const ScoreConfigDataType = {
  NUMERIC: "NUMERIC",
  CATEGORICAL: "CATEGORICAL",
  BOOLEAN: "BOOLEAN",
} as const;

export type ScoreConfigDataType = typeof ScoreConfigDataType[keyof typeof ScoreConfigDataType];

/**
 * Mock PostHog hook - we don't need analytics in embedded components
 */
export const usePostHogClientCapture = () => {
  // Return a no-op capture function
  return () => {
    // Do nothing - analytics disabled in embedded mode
  };
};
