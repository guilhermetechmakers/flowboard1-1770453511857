import { useState } from "react";
import { useParams } from "react-router-dom";
import {
  MousePointer2,
  Move,
  Link2,
  Plus,
  LayoutGrid,
  Undo2,
  Redo2,
  ZoomIn,
  ZoomOut,
  Grid3X3,
  Minimize2,
  MessageSquare,
  Sparkles,
  Users,
  Share2,
  Type,
  FileText,
  Image,
  CheckSquare,
  Table,
  Code,
  StickyNote,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const nodeTypes = [
  { type: "text", icon: Type, label: "Text" },
  { type: "link", icon: Link2, label: "Research Link" },
  { type: "file", icon: FileText, label: "File" },
  { type: "image", icon: Image, label: "Image" },
  { type: "task", icon: CheckSquare, label: "Task" },
  { type: "table", icon: Table, label: "Table" },
  { type: "code", icon: Code, label: "Code" },
  { type: "note", icon: StickyNote, label: "Note" },
];

const mockNodes = [
  { id: "1", x: 100, y: 100, title: "Research Node", type: "text" },
  { id: "2", x: 400, y: 100, title: "Feature Idea", type: "note" },
  { id: "3", x: 250, y: 300, title: "Task: Implement", type: "task" },
];

export function BoardPage() {
  const { boardId } = useParams();
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [aiPanelOpen, setAiPanelOpen] = useState(true);

  return (
    <div className="h-screen flex flex-col bg-muted/30">
      {/* Toolbar */}
      <div className="flex items-center gap-2 p-2 border-b bg-background">
        <Button variant="ghost" size="icon" title="Select">
          <MousePointer2 className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" title="Pan">
          <Move className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" title="Connect">
          <Link2 className="h-4 w-4" />
        </Button>
        <div className="w-px h-6 bg-border" />
        <Button variant="ghost" size="icon" title="Create node">
          <Plus className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" title="Auto-layout">
          <LayoutGrid className="h-4 w-4" />
        </Button>
        <div className="w-px h-6 bg-border" />
        <Button variant="ghost" size="icon" title="Undo">
          <Undo2 className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" title="Redo">
          <Redo2 className="h-4 w-4" />
        </Button>
        <div className="w-px h-6 bg-border" />
        <Button variant="ghost" size="icon" title="Zoom in">
          <ZoomIn className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" title="Zoom out">
          <ZoomOut className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" title="Grid">
          <Grid3X3 className="h-4 w-4" />
        </Button>
        <div className="flex-1" />
        <Button variant="ghost" size="icon" title="Minimap">
          <Minimize2 className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex-1 flex min-h-0">
        {/* Node types palette */}
        <div className="w-14 border-r bg-background flex flex-col items-center py-2 gap-1">
          {nodeTypes.map(({ type, icon: Icon, label }) => (
            <Button
              key={type}
              variant="ghost"
              size="icon"
              title={label}
              className="h-10 w-10"
            >
              <Icon className="h-4 w-4" />
            </Button>
          ))}
        </div>

        {/* Canvas area */}
        <div className="flex-1 relative overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(circle, #E6E9EE 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          >
            {mockNodes.map((node) => (
              <div
                key={node.id}
                onClick={() => setSelectedNode(node.id)}
                className={cn(
                  "absolute w-48 p-3 rounded-lg bg-card border shadow-card cursor-pointer transition-all",
                  selectedNode === node.id && "ring-2 ring-primary shadow-glow"
                )}
                style={{ left: node.x, top: node.y }}
              >
                <div className="flex justify-between items-start">
                  <p className="font-semibold text-sm truncate">{node.title}</p>
                  <span className="text-xs px-2 py-0.5 rounded bg-muted">
                    {node.type}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1 truncate">
                  Content preview...
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Inspector / Node detail panel */}
        {selectedNode && (
          <div className="w-80 border-l bg-background flex flex-col">
            <CardHeader className="p-4 border-b">
              <CardTitle className="text-base">Node details</CardTitle>
              <CardDescription>Edit metadata, content, and AI</CardDescription>
            </CardHeader>
            <CardContent className="p-4 flex-1 overflow-auto">
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Title</label>
                  <div className="mt-1 p-2 rounded border bg-muted/30 text-sm">
                    Research Node
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium">AI Assistant</label>
                  <div className="mt-2 p-3 rounded-lg border bg-primary/5">
                    <p className="text-sm text-muted-foreground">
                      Summarize, expand, suggest links, generate next steps
                    </p>
                    <Button variant="outline" size="sm" className="mt-2">
                      <Sparkles className="h-4 w-4 mr-2" />
                      Generate
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </div>
        )}

        {/* AI Agent chat panel */}
        <div
          className={cn(
            "border-l bg-background transition-all duration-300",
            aiPanelOpen ? "w-80" : "w-12"
          )}
        >
          <div className="flex items-center justify-between p-2 border-b h-12">
            {aiPanelOpen && (
              <span className="font-medium text-sm flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                AI Agent
              </span>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setAiPanelOpen(!aiPanelOpen)}
            >
              <Sparkles className="h-4 w-4" />
            </Button>
          </div>
          {aiPanelOpen && (
            <div className="p-4 space-y-4">
              <p className="text-sm text-muted-foreground">
                Suggestions, action cards, and chat history
              </p>
              <Card>
                <CardContent className="p-3 text-sm">
                  AI suggests: Add 2 more nodes to complete the flow
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>

      {/* Bottom bar: collaboration & timeline */}
      <div className="flex items-center justify-between px-4 py-2 border-t bg-background">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon">
            <Users className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon">
            <Share2 className="h-4 w-4" />
          </Button>
          <span className="text-sm text-muted-foreground">Version history</span>
        </div>
        <div className="flex-1 max-w-md mx-4">
          <div className="h-2 rounded-full bg-muted" />
        </div>
        <span className="text-xs text-muted-foreground">v3</span>
      </div>
    </div>
  );
}
