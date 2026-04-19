// server/utils/aiHelper.js

export const analyzeText = (title, description) => {
  const text = `${title} ${description}`.toLowerCase();
  
  let category = "Other";
  let urgency = "Low";
  let suggestedTags = [];

  // 1. Urgency Detection Engine
  const highUrgency = ["urgent", "asap", "deadline", "tomorrow", "stuck", "blocking", "emergency", "demo day", "break"];
  const mediumUrgency = ["soon", "need help", "issue", "error", "bug", "review", "feedback"];
  
  if (highUrgency.some(word => text.includes(word))) {
    urgency = "High";
  } else if (mediumUrgency.some(word => text.includes(word))) {
    urgency = "Medium";
  }

  // 2. Auto-categorization & Tag Extraction
  const webDevKeywords = ["react", "node", "html", "css", "javascript", "js", "frontend", "backend", "express", "mongo", "mern", "responsive"];
  const designKeywords = ["figma", "ui", "ux", "poster", "design", "layout", "color", "typography", "wireframe", "mockup"];
  const careerKeywords = ["interview", "resume", "cv", "internship", "job", "career", "behavioral", "portfolio"];

  if (webDevKeywords.some(word => text.includes(word))) {
    category = "Web Development";
    // Extract exact matching tags
    suggestedTags = webDevKeywords.filter(word => text.includes(word)).slice(0, 3);
  } 
  else if (designKeywords.some(word => text.includes(word))) {
    category = "Design";
    suggestedTags = designKeywords.filter(word => text.includes(word)).slice(0, 3);
  } 
  else if (careerKeywords.some(word => text.includes(word))) {
    category = "Career";
    suggestedTags = careerKeywords.filter(word => text.includes(word)).slice(0, 3);
  }

  // Fallback if no tags detected
  if (suggestedTags.length === 0) {
    suggestedTags = ["Community Support"];
  }

  // Format tags properly (e.g., "react" -> "React")
  suggestedTags = suggestedTags.map(tag => tag.charAt(0).toUpperCase() + tag.slice(1));

  return { category, urgency, tags: suggestedTags.join(", ") };
};