import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, query, orderBy, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Loader2, Calendar } from "lucide-react";
import { SavedPrediction } from "@/types/prediction";

export default function History() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [predictions, setPredictions] = useState<SavedPrediction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      if (!user) return;

      try {
        const q = query(
          collection(db, "users", user.uid, "predictions"),
          orderBy("timestamp", "desc")
        );
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as SavedPrediction[];
        setPredictions(data);
      } catch (error) {
        console.error("Error fetching history:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--gradient-primary)" }}>
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8 animate-fade-in" style={{ background: "var(--gradient-primary)" }}>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <Button variant="ghost" onClick={() => navigate("/dashboard")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <Button onClick={() => navigate("/upload")}>New Analysis</Button>
        </div>

        <Card style={{ background: "var(--gradient-card)" }}>
          <CardHeader>
            <CardTitle>Analysis History</CardTitle>
            <CardDescription>View all your past skin condition analyses</CardDescription>
          </CardHeader>
        </Card>

        {predictions.length === 0 ? (
          <Card style={{ background: "var(--gradient-card)" }}>
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground mb-4">No analyses yet</p>
              <Button onClick={() => navigate("/upload")}>Start Your First Analysis</Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {predictions.map((prediction, index) => (
              <Card
                key={prediction.id}
                className="cursor-pointer transition-all hover:shadow-[var(--shadow-medium)] hover:scale-[1.02] animate-slide-up"
                style={{ 
                  animationDelay: `${index * 0.1}s`,
                  background: "var(--gradient-card)" 
                }}
                onClick={() => navigate(`/results/${prediction.id}`)}
              >
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <img
                      src={prediction.image_url}
                      alt="Skin condition"
                      className="w-24 h-24 rounded-lg object-cover"
                    />
                    <div className="flex-1 space-y-2">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-lg">{prediction.prediction.disease_label}</h3>
                          <p className="text-sm text-muted-foreground">
                            Confidence: {Math.round(prediction.prediction.confidence_score * 100)}%
                          </p>
                        </div>
                        <Badge variant={prediction.prediction.confidence_score < 0.5 ? "destructive" : "default"}>
                          {prediction.prediction.confidence_score < 0.5 ? "Low" : "High"} Confidence
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {new Date(prediction.timestamp).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {prediction.user_input.body_area} • {prediction.user_input.skin_type} skin
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
