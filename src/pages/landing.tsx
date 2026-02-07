import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Sparkles,
  Network,
  Users,
  Zap,
  ArrowRight,
  Check,
  Play,
} from "lucide-react";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 lg:px-8">
          <Link to="/" className="font-semibold text-xl text-primary">
            FlowBoard
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/about">
              <Button variant="ghost">Help</Button>
            </Link>
            <Link to="/auth/login">
              <Button variant="ghost">Log in</Button>
            </Link>
            <Link to="/auth/signup">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-24 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 -z-10" />
        <div className="container mx-auto text-center max-w-4xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground animate-in-up opacity-0 [animation-fill-mode:forwards] [animation-delay:100ms]">
            AI-assisted visual boards for{" "}
            <span className="bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
              teams that ship
            </span>
          </h1>
          <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto animate-in-up opacity-0 [animation-fill-mode:forwards] [animation-delay:200ms]">
            Organize ideas, research, and workflows as connected flowchart nodes. Each project gets a context-aware AI agent that summarizes, proposes next steps, and generates content.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center animate-in-up opacity-0 [animation-fill-mode:forwards] [animation-delay:300ms]">
            <Link to="/auth/signup">
              <Button size="lg" className="w-full sm:w-auto">
                Get Started
              </Button>
            </Link>
            <Link to="/auth/login">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Request Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Feature cards - Bento grid */}
      <section className="py-24 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-semibold text-center mb-12">
            Everything you need to map and ship
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Sparkles,
                title: "AI Agent",
                description: "Context-aware summaries, next-step suggestions, and content generation with citations.",
              },
              {
                icon: Network,
                title: "Visual Board",
                description: "Infinite canvas with nodes, edges, and real-time collaboration.",
              },
              {
                icon: Users,
                title: "Collaboration",
                description: "Presence, cursors, comments, and assignments. Work together.",
              },
              {
                icon: Zap,
                title: "Integrations",
                description: "Google Drive, Notion, Slack, GitHub. Sync your tools.",
              },
            ].map(({ icon: Icon, title, description }, i) => (
              <Card
                key={title}
                className="overflow-hidden transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 opacity-0 animate-in-up [animation-fill-mode:forwards]"
                style={{ animationDelay: `${400 + i * 100}ms` }}
              >
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>{title}</CardTitle>
                  <CardDescription>{description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Live demo teaser */}
      <section className="py-24 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-semibold text-center mb-6">
              See it in action
            </h2>
            <p className="text-muted-foreground text-center mb-12">
              Explore a sample board with nodes, connections, and AI suggestions.
            </p>
            <Card className="overflow-hidden">
              <div className="aspect-video bg-muted flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Play className="h-8 w-8 text-primary" />
                  </div>
                  <p className="text-muted-foreground">
                    Read-only sample board viewer
                  </p>
                  <Link to="/board/demo">
                    <Button variant="outline" className="mt-4">
                      Open demo board
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="py-24 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-semibold text-center mb-12">
            Simple, transparent pricing
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {["Free", "Pro", "Enterprise"].map((tier, i) => (
              <Card
                key={tier}
                className={i === 1 ? "border-primary shadow-lg scale-105" : ""}
              >
                <CardHeader>
                  <CardTitle>{tier}</CardTitle>
                  <CardDescription>
                    {tier === "Free" && "For individuals and small teams"}
                    {tier === "Pro" && "For growing teams"}
                    {tier === "Enterprise" && "For organizations"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Link to="/checkout">
                    <Button
                      variant={i === 1 ? "default" : "outline"}
                      className="w-full"
                    >
                      Learn more
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="text-3xl font-semibold text-center mb-12">
            Loved by product teams
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                quote: "FlowBoard transformed how we map research and workflows. The AI suggestions are spot-on.",
                author: "Product Manager",
              },
              {
                quote: "Real-time collaboration means we never miss a beat. The canvas is intuitive.",
                author: "Design Lead",
              },
              {
                quote: "Finally, a tool that connects our ideas visually. Export to PNG is a lifesaver.",
                author: "Startup Founder",
              },
            ].map(({ quote, author }) => (
              <Card key={author}>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground italic mb-4">"{quote}"</p>
                  <p className="text-sm font-medium">{author}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 px-4">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex gap-6">
            <Link to="/terms" className="text-sm text-muted-foreground hover:text-foreground">
              Terms
            </Link>
            <Link to="/privacy" className="text-sm text-muted-foreground hover:text-foreground">
              Privacy
            </Link>
            <Link to="/about" className="text-sm text-muted-foreground hover:text-foreground">
              Docs
            </Link>
            <Link to="/about#contact" className="text-sm text-muted-foreground hover:text-foreground">
              Contact
            </Link>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} FlowBoard
          </p>
        </div>
      </footer>
    </div>
  );
}
