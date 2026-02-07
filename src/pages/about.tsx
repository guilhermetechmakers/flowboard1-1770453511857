import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { HelpCircle, Book, Youtube, Mail } from "lucide-react";

const faqs = [
  { q: "How do I create my first board?", a: "Click New Board from the dashboard, then add nodes using the palette or toolbar." },
  { q: "What are AI credits?", a: "AI credits are used when the AI agent summarizes, suggests, or generates content. Usage is tracked per organization." },
  { q: "Can I export my board?", a: "Yes. Export to PNG, PDF, CSV, or JSON from the Import/Export page." },
];

export function AboutPage() {
  return (
    <div className="container mx-auto max-w-4xl py-8 space-y-12">
      <div>
        <h1 className="text-2xl font-semibold">About / Help</h1>
        <p className="text-muted-foreground mt-1">
          Documentation and support resources
        </p>
      </div>

      <section>
        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
          <HelpCircle className="h-5 w-5" />
          FAQ
        </h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <Card key={q}>
              <CardHeader>
                <CardTitle className="text-base">{q}</CardTitle>
                <CardDescription>{a}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
          <Book className="h-5 w-5" />
          Getting started
        </h2>
        <Card>
          <CardContent className="pt-6">
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Create a project from the dashboard</li>
              <li>Add nodes and connect them with edges</li>
              <li>Use the AI agent for suggestions and summaries</li>
              <li>Invite collaborators and collaborate in real time</li>
            </ul>
          </CardContent>
        </Card>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
          <Youtube className="h-5 w-5" />
          Video tutorials
        </h2>
        <p className="text-muted-foreground">
          Video tutorials coming soon. Check our docs for written guides.
        </p>
      </section>

      <section id="contact">
        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
          <Mail className="h-5 w-5" />
          Contact support
        </h2>
        <Card>
          <CardHeader>
            <CardTitle>Contact form</CardTitle>
            <CardDescription>
              Reach out for help or feedback
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="contact-email">Email</Label>
              <Input id="contact-email" type="email" placeholder="you@company.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-message">Message</Label>
              <Input id="contact-message" placeholder="Your message" />
            </div>
            <Button>Send</Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
