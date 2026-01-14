/**
 * Langfuse Remote - Module Federation Entry Point
 *
 * This file serves as the entry point for the federated remote.
 * It imports Langfuse styles to ensure they're bundled with the remote.
 */

// Import Langfuse global styles
import '@/src/styles/globals.css';

// Re-export components for easy consumption from the package
export { default as SimpleTest } from './components/SimpleTest';
export { default as TracesTableStandalone } from './components/TracesTableStandalone';
export { default as SmartTracesTable } from './components/SmartTracesTable';

// Export a simple bootstrap function (kept for Module Federation)
export function bootstrap() {
  console.log('[Langfuse Remote] Module Federation remote initialized');
}

// Auto-initialize
bootstrap();
