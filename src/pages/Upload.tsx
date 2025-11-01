import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, addDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Upload as UploadIcon, ArrowLeft, Loader2 } from "lucide-react";
import { PredictionMetadata, PredictionResponse } from "@/types/prediction";

const MODEL_API_URL = "https://salendra-skin-ai-classifier.hf.space";

export default function Upload() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [metadata, setMetadata] = useState<PredictionMetadata>({
    age: "",
    gender: "",
    skin_tone: "",
    skin_type: "",
    body_area: "",
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageFile || !user) return;

    setLoading(true);
    try {
      // Prepare form data for backend
      const formData = new FormData();
      formData.append("image_file", imageFile);
      formData.append("metadata_json", JSON.stringify(metadata));

      // Call backend API
      const response = await fetch(`${MODEL_API_URL}/predict/`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to get prediction from backend");
      }

      const predictionData: PredictionResponse = await response.json();

      // Save to Firestore
      const docRef = await addDoc(collection(db, "users", user.uid, "predictions"), {
        ...predictionData,
        timestamp: Date.now(),
      });

      toast({
        title: "Analysis complete!",
        description: "Your skin condition has been analyzed.",
      });

      navigate(`/results/${docRef.id}`);
    } catch (error: any) {
      console.error("Error during prediction:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message || "Failed to analyze image. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-8 animate-fade-in" style={{ background: "var(--gradient-primary)" }}>
      <div className="max-w-2xl mx-auto space-y-6">
        <Button variant="ghost" onClick={() => navigate("/dashboard")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>

        <Card style={{ background: "var(--gradient-card)" }}>
          <CardHeader>
            <CardTitle>Upload Skin Photo</CardTitle>
            <CardDescription>Provide a clear photo and some information for AI analysis</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="image">Photo of Affected Area</Label>
                <div className="border-2 border-dashed rounded-xl p-8 text-center hover:border-primary transition-colors">
                  {imagePreview ? (
                    <div className="space-y-4">
                      <img src={imagePreview} alt="Preview" className="max-h-64 mx-auto rounded-lg" />
                      <Button type="button" variant="outline" onClick={() => {
                        setImageFile(null);
                        setImagePreview("");
                      }}>
                        Change Image
                      </Button>
                    </div>
                  ) : (
                    <label htmlFor="image" className="cursor-pointer block">
                      <UploadIcon className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                      <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
                      <Input
                        id="image"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleImageChange}
                        required
                      />
                    </label>
                  )}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="25"
                    value={metadata.age}
                    onChange={(e) => setMetadata({ ...metadata, age: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Select value={metadata.gender} onValueChange={(value) => setMetadata({ ...metadata, gender: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="skin-tone">Skin Tone (1-6)</Label>
                  <Select value={metadata.skin_tone} onValueChange={(value) => setMetadata({ ...metadata, skin_tone: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select skin tone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 - Very Light</SelectItem>
                      <SelectItem value="2">2 - Light</SelectItem>
                      <SelectItem value="3">3 - Medium</SelectItem>
                      <SelectItem value="4">4 - Tan</SelectItem>
                      <SelectItem value="5">5 - Dark</SelectItem>
                      <SelectItem value="6">6 - Very Dark</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="skin-type">Skin Type</Label>
                  <Select value={metadata.skin_type} onValueChange={(value) => setMetadata({ ...metadata, skin_type: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select skin type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Normal">Normal</SelectItem>
                      <SelectItem value="Oily">Oily</SelectItem>
                      <SelectItem value="Dry">Dry</SelectItem>
                      <SelectItem value="Combination">Combination</SelectItem>
                      <SelectItem value="Sensitive">Sensitive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="body-area">Affected Body Area</Label>
                <Select value={metadata.body_area} onValueChange={(value) => setMetadata({ ...metadata, body_area: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select body area" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Face">Face</SelectItem>
                    <SelectItem value="Neck">Neck</SelectItem>
                    <SelectItem value="Chest">Chest</SelectItem>
                    <SelectItem value="Back">Back</SelectItem>
                    <SelectItem value="Arms">Arms</SelectItem>
                    <SelectItem value="Hands">Hands</SelectItem>
                    <SelectItem value="Legs">Legs</SelectItem>
                    <SelectItem value="Feet">Feet</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button type="submit" className="w-full" disabled={loading || !imageFile}>
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  "Analyze Image"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
