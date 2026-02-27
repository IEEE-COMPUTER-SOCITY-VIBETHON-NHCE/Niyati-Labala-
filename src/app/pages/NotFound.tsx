import { useNavigate } from 'react-router';
import { Home, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="mb-8">
          <h1 className="text-[120px] font-bold text-[#1E3A8A] leading-none">404</h1>
          <h2 className="text-2xl text-[#1E3A8A] mb-2">Page Not Found</h2>
          <p className="text-muted-foreground">
            Oops! The page you're looking for doesn't exist or has been moved.
          </p>
        </div>

        <div className="flex gap-3 justify-center">
          <Button
            onClick={() => navigate(-1)}
            variant="outline"
            className="gap-2"
          >
            <ArrowLeft size={18} />
            Go Back
          </Button>
          <Button
            onClick={() => navigate('/dashboard')}
            className="bg-[#1E3A8A] hover:bg-[#1E3A8A]/90 gap-2"
          >
            <Home size={18} />
            Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
}
