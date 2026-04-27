import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { FileQuestion } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-svh flex flex-col items-center justify-center p-4">
      <div className="space-y-3 text-center max-w-md">
        <h1 className="text-7xl font-bold tracking-tight text-primary">404</h1>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">Page Not Found</h2>
        <p className="text-muted-foreground text-sm">
          We couldn't find the page you're looking for. It might have been moved, deleted, or perhaps the URL is incorrect.
        </p>
      </div>
      <div className="mt-6">
        <Button asChild size="lg" className="w-full sm:w-auto px-8">
          <Link to="/dashboard">Continue to Dashboard</Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
