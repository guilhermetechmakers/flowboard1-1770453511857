import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, LayoutTemplate } from "lucide-react";

const mockTemplates = [
  { id: "1", name: "Product Research", description: "Structured research and findings", category: "Research" },
  { id: "2", name: "Feature Roadmap", description: "Prioritized feature backlog", category: "Product" },
  { id: "3", name: "User Flow", description: "Journey mapping canvas", category: "Design" },
  { id: "4", name: "Sprint Planning", description: "Agile sprint board", category: "Development" },
];

export function TemplatesPage() {
  const [search, setSearch] = useState("");

  return (
    <div className="container mx-auto max-w-6xl py-8 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Templates & Examples</h1>
        <p className="text-muted-foreground mt-1">
          Starter boards and onboarding examples
        </p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search templates..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockTemplates.map((template) => (
          <Card
            key={template.id}
            className="overflow-hidden transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1"
          >
            <div className="aspect-video bg-muted flex items-center justify-center">
              <LayoutTemplate className="h-16 w-16 text-muted-foreground" />
            </div>
            <CardHeader>
              <CardTitle className="text-base">{template.name}</CardTitle>
              <CardDescription>{template.description}</CardDescription>
              <span className="text-xs text-muted-foreground">{template.category}</span>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full" asChild>
                <Link to={`/board/${template.id}?template=true`}>
                  Apply template
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
