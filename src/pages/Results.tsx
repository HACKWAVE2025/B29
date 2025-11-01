import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Disclaimer } from "@/components/Disclaimer";
import { ArrowLeft, Loader2, AlertTriangle, CheckCircle2 } from "lucide-react";
import { SavedPrediction } from "@/types/prediction";

export default function Results() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [prediction, setPrediction] = useState<SavedPrediction | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPrediction = async () => {
      if (!user || !id) return;
      
      try {
        const docRef = doc(db, "users", user.uid, "predictions", id);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          setPrediction({ id: docSnap.id, ...docSnap.data() } as SavedPrediction);
        }
      } catch (error) {
        console.error("Error fetching prediction:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPrediction();
  }, [id, user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--gradient-primary)" }}>
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!prediction) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4" style={{ background: "var(--gradient-primary)" }}>
        <Card>
          <CardContent className="p-6">
            <p>Prediction not found</p>
            <Button onClick={() => navigate("/dashboard")} className="mt-4">
              Go to Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const confidencePercent = Math.round(prediction.prediction.confidence_score * 100);
  const isLowConfidence = prediction.prediction.confidence_score < 0.5;

  return (
    <div className="min-h-screen p-4 md:p-8 animate-fade-in" style={{ background: "var(--gradient-primary)" }}>
      <div className="max-w-4xl mx-auto space-y-6">
        <Button variant="ghost" onClick={() => navigate("/dashboard")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>

        <Disclaimer />

        {isLowConfidence && (
          <Card className="border-warning bg-warning/10">
            <CardContent className="p-4 flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-warning flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-warning-foreground">Low Confidence Warning</p>
                <p className="text-sm text-muted-foreground mt-1">
                  The AI is not confident in this result. Please consider professional consultation for accurate diagnosis.
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          <Card style={{ background: "var(--gradient-card)" }}>
            <CardHeader>
              <CardTitle>Original Image</CardTitle>
            </CardHeader>
            <CardContent>
              <img
                src={prediction.image_url}
                alt="Analyzed skin condition"
                className="w-full rounded-lg"
              />
            </CardContent>
          </Card>

          <Card style={{ background: "var(--gradient-card)" }}>
            <CardHeader>
              <CardTitle>Analysis Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Detected Condition</span>
                  <Badge variant={isLowConfidence ? "destructive" : "default"} className="text-lg px-4 py-1">
                    {prediction.prediction.disease_label}
                  </Badge>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Confidence Score</span>
                  <span className="text-2xl font-bold text-primary">{confidencePercent}%</span>
                </div>
                <Progress value={confidencePercent} className="h-3" />
                <p className="text-xs text-muted-foreground mt-2">
                  {isLowConfidence ? "Low confidence - seek professional advice" : "AI confidence level"}
                </p>
              </div>

              <div className="pt-4 border-t space-y-2">
                <h4 className="font-medium text-sm">Patient Information</h4>
                <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                  <div>Age: {prediction.user_input.age}</div>
                  <div>Gender: {prediction.user_input.gender}</div>
                  <div>Skin Type: {prediction.user_input.skin_type}</div>
                  <div>Body Area: {prediction.user_input.body_area}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card style={{ background: "var(--gradient-card)" }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-success" />
              Personalized Skincare Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-2">{prediction.recommendation.description}</p>
              <p className="text-xs text-muted-foreground">Duration: {prediction.recommendation.plan_duration}</p>
            </div>

            <div>
              <h4 className="font-medium text-sm mb-2">General Advice</h4>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                {prediction.recommendation.general_advice.map((advice, index) => (
                  <li key={index}>{advice}</li>
                ))}
              </ul>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium text-sm mb-2">Morning Routine</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  {prediction.recommendation.morning_routine.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-medium text-sm mb-2">Night Routine</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  {prediction.recommendation.night_routine.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-4">
          <Button onClick={() => navigate("/upload")} className="flex-1">
            New Analysis
          </Button>
          <Button onClick={() => navigate("/history")} variant="outline" className="flex-1">
            View History
          </Button>
        </div>
      </div>
    </div>
  );
}
