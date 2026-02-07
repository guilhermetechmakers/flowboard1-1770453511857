import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";

export function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto max-w-3xl py-12">
      <Card>
        <CardHeader>
          <CardTitle>Privacy Policy</CardTitle>
          <CardDescription>Data usage and contact info</CardDescription>
        </CardHeader>
        <CardContent className="prose prose-sm max-w-none">
          <h2>Data collection</h2>
          <p>
            We collect information you provide when creating an account, using our services, or contacting us. This includes name, email, and usage data.
          </p>
          <h2>Data retention</h2>
          <p>
            We retain your data for as long as your account is active or as needed to provide services. You may request deletion at any time.
          </p>
          <h2>Your rights</h2>
          <p>
            You have the right to access, correct, or delete your personal data. Contact us to exercise these rights.
          </p>
          <h2>Data protection contact</h2>
          <p>
            For privacy-related inquiries: privacy@flowboard.com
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
