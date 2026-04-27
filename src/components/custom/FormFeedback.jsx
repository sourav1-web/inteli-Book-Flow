import React from 'react';
import { AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

const FormFeedback = ({ children, className = "" }) => {
  return (
    <div className={cn("flex items-center gap-1 text-xs font-medium text-destructive mt-1.5 animate-in slide-in-from-top-1 fade-in duration-200", className)}>
      <AlertCircle className="size-3" />
      <span>{children}</span>
    </div>
  );
};

export default FormFeedback;
