import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { HomeIcon, SearchXIcon } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-md mx-auto text-center">
        <div className="w-24 h-24 bg-secondary border-3 border-foreground mx-auto mb-6 flex items-center justify-center">
          <SearchXIcon className="h-12 w-12 text-foreground" />
        </div>
        
        <h1 className="text-6xl font-black mb-4">404</h1>
        <h2 className="text-2xl font-black mb-4">Page Not Found</h2>
        <p className="text-muted-foreground mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        
        <Link to="/">
          <Button className="gap-2">
            <HomeIcon className="h-4 w-4" />
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
