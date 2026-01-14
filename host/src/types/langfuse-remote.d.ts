/**
 * Type declarations for Module Federation remote - Langfuse Components
 */

// ===== RECOMMENDED: Standalone Components (No Backend Required) =====
declare module 'langfuseRemote/TracesTableStandalone' {
  import { ComponentType } from 'react';

  interface TracesTableStandaloneProps {
    projectId: string;
    limitRows?: number;
  }

  const TracesTableStandalone: ComponentType<TracesTableStandaloneProps>;
  export default TracesTableStandalone;
}

// ===== EASY: shadcn/ui Basic Components =====
declare module 'langfuseRemote/ui/Button' {
  import { ComponentType, ButtonHTMLAttributes } from 'react';

  export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
    size?: 'default' | 'sm' | 'lg' | 'icon';
  }

  const Button: ComponentType<ButtonProps>;
  export { Button };
}

declare module 'langfuseRemote/ui/Badge' {
  import { ComponentType, HTMLAttributes } from 'react';

  export interface BadgeProps extends HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'secondary' | 'destructive' | 'outline';
  }

  const Badge: ComponentType<BadgeProps>;
  export { Badge };
}

declare module 'langfuseRemote/ui/Card' {
  import { ComponentType, HTMLAttributes } from 'react';

  const Card: ComponentType<HTMLAttributes<HTMLDivElement>>;
  const CardHeader: ComponentType<HTMLAttributes<HTMLDivElement>>;
  const CardTitle: ComponentType<HTMLAttributes<HTMLHeadingElement>>;
  const CardDescription: ComponentType<HTMLAttributes<HTMLParagraphElement>>;
  const CardContent: ComponentType<HTMLAttributes<HTMLDivElement>>;
  const CardFooter: ComponentType<HTMLAttributes<HTMLDivElement>>;

  export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };
}

declare module 'langfuseRemote/ui/Alert' {
  import { ComponentType, HTMLAttributes } from 'react';

  export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'destructive';
  }

  const Alert: ComponentType<AlertProps>;
  const AlertTitle: ComponentType<HTMLAttributes<HTMLHeadingElement>>;
  const AlertDescription: ComponentType<HTMLAttributes<HTMLParagraphElement>>;

  export { Alert, AlertTitle, AlertDescription };
}

declare module 'langfuseRemote/ui/Input' {
  import { ComponentType, InputHTMLAttributes } from 'react';

  export interface InputProps extends InputHTMLAttributes<HTMLInputElement> { }

  const Input: ComponentType<InputProps>;
  export { Input };
}

declare module 'langfuseRemote/ui/Label' {
  import { ComponentType, LabelHTMLAttributes } from 'react';

  export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> { }

  const Label: ComponentType<LabelProps>;
  export { Label };
}

declare module 'langfuseRemote/ui/Skeleton' {
  import { ComponentType, HTMLAttributes } from 'react';

  const Skeleton: ComponentType<HTMLAttributes<HTMLDivElement>>;
  export { Skeleton };
}

declare module 'langfuseRemote/ui/Separator' {
  import { ComponentType } from 'react';

  export interface SeparatorProps {
    orientation?: 'horizontal' | 'vertical';
    className?: string;
  }

  const Separator: ComponentType<SeparatorProps>;
  export { Separator };
}

declare module 'langfuseRemote/ui/Tooltip' {
  import { ComponentType, ReactNode } from 'react';

  const TooltipProvider: ComponentType<{ children: ReactNode }>;
  const Tooltip: ComponentType<{ children: ReactNode }>;
  const TooltipTrigger: ComponentType<{ children: ReactNode }>;
  const TooltipContent: ComponentType<{ children: ReactNode; className?: string }>;

  export { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent };
}

// ===== EASY: Display Components =====
declare module 'langfuseRemote/LocalIsoDate' {
  import { ComponentType } from 'react';

  export interface LocalIsoDateProps {
    date: Date | string;
    showTime?: boolean;
  }

  const LocalIsoDate: ComponentType<LocalIsoDateProps>;
  export default LocalIsoDate;
}

declare module 'langfuseRemote/ItemBadge' {
  import { ComponentType } from 'react';

  export interface ItemBadgeProps {
    type: string;
    className?: string;
  }

  const ItemBadge: ComponentType<ItemBadgeProps>;
  export default ItemBadge;
}

declare module 'langfuseRemote/CodeJsonViewer' {
  import { ComponentType } from 'react';

  export interface CodeJsonViewerProps {
    json: any;
    className?: string;
  }

  const CodeJsonViewer: ComponentType<CodeJsonViewerProps>;
  export default CodeJsonViewer;
}

declare module 'langfuseRemote/LevelCountsDisplay' {
  import { ComponentType } from 'react';

  export interface LevelCountsDisplayProps {
    counts: {
      ERROR?: number;
      WARNING?: number;
      DEBUG?: number;
      DEFAULT?: number;
    };
  }

  const LevelCountsDisplay: ComponentType<LevelCountsDisplayProps>;
  export default LevelCountsDisplay;
}

declare module 'langfuseRemote/SmartTracesTable' {
  import { ComponentType } from 'react';

  export interface SmartTracesTableProps {
    projectId: string;
    accessToken?: string;
    jwt?: string;
  }

  const SmartTracesTable: ComponentType<SmartTracesTableProps>;
  export default SmartTracesTable;
}

declare module 'langfuseRemote/SmartTracesChart' {
  import { ComponentType } from 'react';

  export interface SmartTracesChartProps {
    projectId: string;
  }

  const SmartTracesChart: ComponentType<SmartTracesChartProps>;
  export default SmartTracesChart;
}
