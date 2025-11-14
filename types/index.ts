export interface VideoIdea {
  overview: string;
  proof: string[];
  titles: string[];
  thumbnailSuggestions: ThumbnailSuggestion[];
  videoStructure: {
    hook: string;
    value: string;
    cta: string;
  };
}

export interface ThumbnailSuggestion {
  type: "image" | "text";
  content: string; // Base64 for images, text description for text
  description?: string;
}
