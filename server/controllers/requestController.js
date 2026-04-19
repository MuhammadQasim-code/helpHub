import Request from "../models/Request.js";

// @desc    Create a new community help request
// @route   POST /api/requests
export const createRequest = async (req, res) => {
  try {
    const { title, description, category, urgency, tags, location } = req.body;

    const request = await Request.create({
      title,
      description,
      category,
      urgency,
      tags,
      location,
      creator: req.user.id, // Linked via protect middleware
    });

    res.status(201).json(request);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get all requests for the feed
// @route   GET /api/requests
export const getRequests = async (req, res) => {
  try {
    const requests = await Request.find()
      .populate("creator", "name location trustScore")
      .sort("-createdAt");
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get a single request by ID
// @route   GET /api/requests/:id
export const getRequestById = async (req, res) => {
  try {
    const request = await Request.findById(req.params.id)
      .populate("creator", "name location trustScore email");
    
    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }
    res.json(request);
  } catch (error) {
    res.status(400).json({ message: "Invalid ID format" });
  }
};

// @desc    Get AI-generated suggestions for request optimization
// @route   POST /api/requests/analyze
export const getAISuggestions = async (req, res) => {
  try {
    const { title, description } = req.body;

    // Simulated AI Logic for Hackathon Demo
    // In a production app, you would call OpenAI/Gemini API here
    const suggestions = {
      optimizedTitle: `HELP: ${title}`,
      recommendedTags: ["Urgent", "Technical", "Mentorship"],
      clarityScore: Math.floor(Math.random() * (95 - 70 + 1)) + 70, // Random score between 70-95
      feedback: "Your description is good, but adding a specific deadline might increase response rate by 30%."
    };

    res.json(suggestions);
  } catch (error) {
    res.status(500).json({ message: "AI Analysis failed" });
  }
};