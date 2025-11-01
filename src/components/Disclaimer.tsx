import { AlertTriangle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export function Disclaimer() {
  return (
    <Alert className="border-warning/50 bg-warning/10">
      <AlertTriangle className="h-4 w-4 text-warning" />
      <AlertDescription className="text-sm">
        ⚠️ This is not a medical diagnosis. This app is an AI assistant tool. Always consult a dermatologist for professional medical advice.
      </AlertDescription>
    </Alert>
  );
}
