import React from 'react';
import { ArrowLeft, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
  title: string;
  showBack?: boolean;
  showSettings?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  title, 
  showBack = true, 
  showSettings = false 
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border p-5 sticky top-0 z-40 shadow-sm">
        <div className="relative max-w-md mx-auto flex items-center justify-center">
          <div className="flex items-center gap-1">
            {showBack && !isHome && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate(-1)}
                className="shrink-0"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
            )}
            {showSettings && isHome && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate('/settings')}
                className="shrink-0"
              >
                <Settings className="h-5 w-5" />
              </Button>
            )}
            <h1 className="text-xl font-semibold text-foreground truncate">{title}</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto p-4 pb-20">
        {children}
      </main>
    </div>
  );
};

export default Layout;