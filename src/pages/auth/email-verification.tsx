import { useState } from "react";
import { Link } from "react-router-dom";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, XCircle } from "lucide-react";

export function EmailVerificationPage() {
  const [searchParams] = useSearchParams();
  const success = searchParams.get("status") !== "failed";
  const [resending, setResending] = useState(false);

  const handleResend = async () => {
    setResending(true);
    try {
      // await apiPost("/auth/verify/resend");
      await new Promise((r) => setTimeout(r, 500));
    } finally {
      setResending(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
          {success ? (
            <CheckCircle className="h-8 w-8 text-primary" />
          ) : (
            <XCircle className="h-8 w-8 text-destructive" />
          )}
        </div>
        <CardTitle className="text-center">
          {success ? "Email verified" : "Verification failed"}
        </CardTitle>
        <CardDescription className="text-center">
          {success
            ? "Your email has been successfully verified. You can now access your account."
            : "The verification link may have expired or is invalid. Please request a new one."}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!success && (
          <Button
            variant="outline"
            className="w-full"
            onClick={handleResend}
            disabled={resending}
          >
            {resending ? "Sending..." : "Resend verification email"}
          </Button>
        )}
        <Link to={success ? "/dashboard" : "/auth/login"}>
          <Button className="w-full">{success ? "Continue to dashboard" : "Back to login"}</Button>
        </Link>
      </CardContent>
    </Card>
  );
}
