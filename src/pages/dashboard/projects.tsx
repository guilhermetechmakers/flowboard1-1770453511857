import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, FolderKanban } from "lucide-react";

const mockProjects = [
  { id: "1", name: "Product Research Q1", lastActivity: "2 hours ago", collaborators: 3 },
  { id: "2", name: "Feature Roadmap", lastActivity: "Yesterday", collaborators: 5 },
  { id: "3", name: "User Flow Mapping", lastActivity: "2 days ago", collaborators: 2 },
  { id: "4", name: "Competitive Analysis", lastActivity: "1 week ago", collaborators: 4 },
];

export function DashboardProjects() {
  const [search, setSearch] = useState("");
  const location = useLocation();
  const isNew = location.pathname.endsWith("/new");

  if (isNew) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <h1 className="text-2xl font-semibold">Create new project</h1>
        <Card>
          <CardHeader>
            <CardTitle>New board</CardTitle>
            <CardDescription>
              Start with a blank canvas or choose a template
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full" asChild>
              <Link to="/board/new">Blank board</Link>
            </Button>
            <Button variant="outline" className="w-full" asChild>
              <Link to="/templates">Choose template</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <h1 className="text-2xl font-semibold">Projects</h1>
        <Link to="/dashboard/projects/new">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Project
          </Button>
        </Link>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search projects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockProjects.map((project) => (
          <Card
            key={project.id}
            className="overflow-hidden transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1"
          >
            <Link to={`/board/${project.id}`}>
              <div className="aspect-video bg-muted flex items-center justify-center">
                <FolderKanban className="h-12 w-12 text-muted-foreground" />
              </div>
              <CardHeader>
                <CardTitle className="text-base">{project.name}</CardTitle>
                <CardDescription>
                  {project.lastActivity} · {project.collaborators} collaborators
                </CardDescription>
              </CardHeader>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
