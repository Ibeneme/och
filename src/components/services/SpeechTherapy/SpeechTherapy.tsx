"use client";

import { BookOpen, Brain, Lightbulb, MessageSquare, Utensils } from "lucide-react";
import ServicePage from "@/src/components/services/ServicePage";
import content from "@/src/locales/services/speech-therapy.json";

export default function SpeechTherapyComponent() {
  return (
    <ServicePage
      slug="services/speech-therapy"
      content={content}
      photo="/images/services/ot_i.jpg"
      overviewPhoto="/images/services/ot_j.jpg"
      icons={[MessageSquare, Utensils, Brain, Lightbulb, BookOpen]}
    />
  );
}
