import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Upload, Download, FileJson } from "lucide-react";

export function ImportExportPage() {
  const [importFile, setImportFile] = useState<File | null>(null);

  return (
    <div className="container mx-auto max-w-4xl py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Import / Export</h1>
        <p className="text-muted-foreground mt-1">
          Data ingestion and content export
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5" />
              Import
            </CardTitle>
            <CardDescription>
              CSV/JSON upload, column mapping, validation
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div
              className="border-2 border-dashed rounded-lg p-8 text-center"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const file = e.dataTransfer.files[0];
                if (file) setImportFile(file);
              }}
            >
              <FileJson className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-sm text-muted-foreground mb-2">
                Drag and drop CSV or JSON, or click to browse
              </p>
              <Input
                type="file"
                accept=".csv,.json"
                className="hidden"
                id="import-file"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) setImportFile(f);
                }}
              />
              <Button variant="outline" asChild>
                <label htmlFor="import-file" className="cursor-pointer">
                  Select file
                </label>
              </Button>
              {importFile && (
                <p className="mt-2 text-sm text-muted-foreground">
                  {importFile.name}
                </p>
              )}
            </div>
            <Button disabled={!importFile}>Import</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download className="h-5 w-5" />
              Export
            </CardTitle>
            <CardDescription>
              Select area/nodes, PNG/PDF/CSV/JSON, resolution
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm font-medium">Export format</p>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm">
                  PNG
                </Button>
                <Button variant="outline" size="sm">
                  PDF
                </Button>
                <Button variant="outline" size="sm">
                  CSV
                </Button>
                <Button variant="outline" size="sm">
                  JSON
                </Button>
              </div>
            </div>
            <Button>Export</Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Import / Export history</CardTitle>
          <CardDescription>
            Recent imports and downloads
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            No recent imports or exports
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
