import { useLocation } from "wouter";
import { FileQuestion } from "lucide-react";

export default function NotFound() {
  const [, setLocation] = useLocation();

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
      <div className="w-20 h-20 bg-muted/50 rounded-full flex items-center justify-center mb-4">
        <FileQuestion className="w-8 h-8 text-muted-foreground" />
      </div>
      <h1 className="text-xl font-medium text-foreground mb-2">Page Not Found</h1>
      <p className="text-sm text-muted-foreground mb-6">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <button 
        onClick={() => setLocation("/")}
        className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full text-sm font-medium shadow-sm"
      >
        Return Home
      </button>
    </div>
  );
}
