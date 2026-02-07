import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { RefreshCw, HelpCircle } from "lucide-react";

export function ServerErrorPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="text-center space-y-6 max-w-md">
        <h1 className="text-6xl font-bold text-muted-foreground">500</h1>
        <h2 className="text-2xl font-semibold">Something went wrong</h2>
        <p className="text-muted-foreground">
          We&apos;re sorry, but something went wrong on our end. Please try again later.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button onClick={() => window.location.reload()}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry
          </Button>
          <Link to="/about#contact">
            <Button variant="outline">
              <HelpCircle className="h-4 w-4 mr-2" />
              Contact support
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
