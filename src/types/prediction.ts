export interface PredictionMetadata {
  age: string;
  gender: string;
  skin_tone: string;
  skin_type: string;
  body_area: string;
}

export interface PredictionResult {
  disease_label: string;
  confidence_score: number;
}

export interface Recommendation {
  disease_name: string;
  description: string;
  plan_duration: string;
  general_advice: string[];
  morning_routine: string[];
  night_routine: string[];
}

export interface PredictionResponse {
  user_input: PredictionMetadata;
  prediction: PredictionResult;
  recommendation: Recommendation;
}

export interface SavedPrediction extends PredictionResponse {
  id: string;
  userId: string;
  image_url: string;
  timestamp: number;
}
