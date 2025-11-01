import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, TrendingUp } from "lucide-react";

export default function Progress() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen p-4 md:p-8 animate-fade-in" style={{ background: "var(--gradient-primary)" }}>
      <div className="max-w-4xl mx-auto space-y-6">
        <Button variant="ghost" onClick={() => navigate("/dashboard")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>

        <Card style={{ background: "var(--gradient-card)" }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-primary" />
              Progress Tracking
            </CardTitle>
            <CardDescription>Compare your skin condition over time</CardDescription>
          </CardHeader>
          <CardContent className="p-12 text-center">
            <div className="max-w-md mx-auto space-y-4">
              <div className="p-4 bg-primary/10 rounded-2xl w-fit mx-auto">
                <TrendingUp className="h-12 w-12 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Coming Soon</h3>
              <p className="text-muted-foreground">
                Progress tracking will allow you to upload follow-up photos and compare them with your previous analyses to monitor improvement over time.
              </p>
              <div className="pt-4">
                <Button onClick={() => navigate("/upload")}>
                  Upload New Analysis
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card style={{ background: "var(--gradient-card)" }}>
          <CardHeader>
            <CardTitle>How Progress Tracking Will Work</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold">
                  1
                </div>
                <div>
                  <p className="font-medium">Complete Initial Analysis</p>
                  <p className="text-sm text-muted-foreground">Upload your first photo and get baseline results</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold">
                  2
                </div>
                <div>
                  <p className="font-medium">Follow Your Care Plan</p>
                  <p className="text-sm text-muted-foreground">Use the AI-recommended skincare routine</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold">
                  3
                </div>
                <div>
                  <p className="font-medium">Track Your Progress</p>
                  <p className="text-sm text-muted-foreground">Upload follow-up photos to see side-by-side comparisons</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
