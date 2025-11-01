import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Camera, History, TrendingUp, LogOut, Activity } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      toast({
        title: "Signed out",
        description: "You've been successfully signed out.",
      });
      navigate("/auth");
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to sign out.",
      });
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-8 animate-fade-in" style={{ background: "var(--gradient-primary)" }}>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <Activity className="h-8 w-8 text-primary" />
              Hi, {user?.displayName || "User"} 👋
            </h1>
            <p className="text-muted-foreground mt-1">Welcome to your SkinAI dashboard</p>
          </div>
          <Button variant="outline" size="sm" onClick={handleSignOut}>
            <LogOut className="h-4 w-4 mr-2" />
            Sign Out
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <Card
            className="cursor-pointer transition-all hover:shadow-[var(--shadow-medium)] hover:scale-105 animate-slide-up"
            style={{ animationDelay: "0.1s", background: "var(--gradient-card)" }}
            onClick={() => navigate("/upload")}
          >
            <CardHeader>
              <div className="p-3 bg-primary/10 rounded-2xl w-fit">
                <Camera className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="mt-4">New Analysis</CardTitle>
              <CardDescription>Upload a photo to analyze your skin condition</CardDescription>
            </CardHeader>
          </Card>

          <Card
            className="cursor-pointer transition-all hover:shadow-[var(--shadow-medium)] hover:scale-105 animate-slide-up"
            style={{ animationDelay: "0.2s", background: "var(--gradient-card)" }}
            onClick={() => navigate("/history")}
          >
            <CardHeader>
              <div className="p-3 bg-primary/10 rounded-2xl w-fit">
                <History className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="mt-4">History</CardTitle>
              <CardDescription>View your past analyses and results</CardDescription>
            </CardHeader>
          </Card>

          <Card
            className="cursor-pointer transition-all hover:shadow-[var(--shadow-medium)] hover:scale-105 animate-slide-up"
            style={{ animationDelay: "0.3s", background: "var(--gradient-card)" }}
            onClick={() => navigate("/progress")}
          >
            <CardHeader>
              <div className="p-3 bg-primary/10 rounded-2xl w-fit">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="mt-4">Progress</CardTitle>
              <CardDescription>Track your skin health improvement</CardDescription>
            </CardHeader>
          </Card>
        </div>

        <Card style={{ background: "var(--gradient-card)" }}>
          <CardHeader>
            <CardTitle>About SkinAI Classifier</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Our AI-powered tool analyzes skin conditions across 26 different disease categories. Upload a clear photo of the affected area and provide some basic information to receive personalized insights and recommendations.
            </p>
            <div className="p-4 bg-warning/10 rounded-xl border border-warning/30">
              <p className="text-sm font-medium text-warning-foreground">
                ⚠️ Important: This tool is for educational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult with a qualified dermatologist for proper evaluation and care.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
