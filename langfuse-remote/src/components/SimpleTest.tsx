/**
 * Simple test component to verify Module Federation is working
 */
export interface SimpleTestProps {
  projectId: string;
}

function SimpleTest({ projectId }: SimpleTestProps) {
  return (
    <div className="p-6 border-2 border-primary rounded-lg bg-card">
      <h3 className="text-lg font-semibold mb-2">Module Federation Test</h3>
      <p className="text-sm text-muted-foreground">
        ✅ Successfully loaded federated component from langfuseRemote
      </p>
      <p className="text-sm text-muted-foreground mt-2">
        Project ID: <span className="font-mono font-bold">{projectId}</span>
      </p>
      <div className="mt-4 p-3 bg-muted rounded">
        <p className="text-xs font-mono">
          This component is loaded dynamically via Module Federation from port 3002
        </p>
      </div>
    </div>
  );
}

export default SimpleTest;
