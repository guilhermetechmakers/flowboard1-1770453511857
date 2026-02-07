import { Outlet } from "react-router-dom";
import { Link } from "react-router-dom";

export function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </div>
      <div className="hidden lg:flex lg:w-1/2 bg-primary/10 items-center justify-center p-12">
        <div className="max-w-md text-center space-y-6">
          <h2 className="text-2xl font-semibold text-foreground">
            Organize ideas. Collaborate visually. Ship faster.
          </h2>
          <p className="text-muted-foreground">
            FlowBoard helps teams map workflows, research, and data as connected nodes—with AI that summarizes, suggests, and generates.
          </p>
          <Link
            to="/"
            className="inline-flex items-center text-primary hover:underline font-medium"
          >
            Learn more about FlowBoard →
          </Link>
        </div>
      </div>
    </div>
  );
}
