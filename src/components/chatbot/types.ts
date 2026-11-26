export interface ActionButton {
  label: string;
  url: string;
  type: "link" | "tel" | "whatsapp";
  isExternal?: boolean;
}

export interface FAQItem {
  id: string;
  category: "about" | "mission-vision" | "president" | "initiatives" | "blood-donation" | "welfare" | "contact";
  categoryLabel: string;
  question: string;
  answer: string;
  keywords: string[];
  action?: ActionButton;
  suggestedFollowUps?: string[]; // IDs of related FAQs
}

export interface ChatMessage {
  id: string;
  sender: "user" | "assistant";
  text: string;
  timestamp: string;
  action?: ActionButton;
  isFallback?: boolean;
  relatedFaqIds?: string[];
}
