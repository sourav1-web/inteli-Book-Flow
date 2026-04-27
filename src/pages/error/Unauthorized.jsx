import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const Unauthorized = () => {
  return (
    <div className="min-h-svh flex flex-col items-center justify-center bg-background p-4">
      <div className="text-center max-w-md space-y-3">
        <h1 className="text-7xl font-bold tracking-tight text-destructive">401</h1>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">Unauthorized Access</h2>
        <p className="text-muted-foreground text-sm">
          You don't have the necessary permissions to view this page. If you believe this is a mistake, please contact your administrator.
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

export default Unauthorized;
