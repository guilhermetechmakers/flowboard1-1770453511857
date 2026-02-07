import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";

export function TermsPage() {
  return (
    <div className="container mx-auto max-w-3xl py-12">
      <Card>
        <CardHeader>
          <CardTitle>Terms of Service</CardTitle>
          <CardDescription>Legal agreement and archived versions</CardDescription>
        </CardHeader>
        <CardContent className="prose prose-sm max-w-none">
          <h2>Acceptable use</h2>
          <p>
            You agree to use FlowBoard in compliance with applicable laws and in a manner that does not infringe on the rights of others.
          </p>
          <h2>Liability</h2>
          <p>
            FlowBoard is provided &quot;as is.&quot; We are not liable for indirect, incidental, or consequential damages.
          </p>
          <h2>Versioning</h2>
          <p>
            We may update these terms. Continued use of the service constitutes acceptance of updated terms.
          </p>
        </CardContent>
      </Card>
      <p className="mt-6 text-center">
        <Link to="/" className="text-primary hover:underline">
          Back to home
        </Link>
      </p>
    </div>
  );
}
