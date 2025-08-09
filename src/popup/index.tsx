import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Settings, Github, Play, ClipboardList } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function Popup() {
  return (
    <div className="w-[320px] bg-background text-foreground">
      <header className="flex items-center justify-between p-3 border-b">
        <div className="flex items-center gap-2">
          <Github className="w-5 h-5" />
          <span className="font-semibold">AI PR Reviewer</span>
        </div>
        <Button variant="secondary" className="h-8 px-3">
          <Settings className="w-4 h-4 mr-1" />
          Settings
        </Button>
      </header>

      <main className="p-3 space-y-3">
        <Card>
          <CardHeader>
            <div className="font-medium">Analyze Current PR</div>
            <ClipboardList className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="grid gap-2">
              <div className="grid gap-1">
                <Label htmlFor="apiKey">OpenAI API Key</Label>
                <Input id="apiKey" placeholder="sk-..." type="password" />
              </div>
              <div className="grid gap-1">
                <Label htmlFor="repo">Repository URL</Label>
                <Input id="repo" placeholder="https://github.com/org/repo/pull/123" />
              </div>
              <Button className="mt-1">
                <Play className="w-4 h-4 mr-1" />
                Run Analysis
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

const root = createRoot(document.getElementById("root")!);
root.render(<Popup />);
