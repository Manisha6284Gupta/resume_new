import VisitingCard from "../models/VisitingCard.js";

// Create or update visiting card
export const createOrUpdateVisitingCard = async (req, res) => {
     console.log("✅ Received request to create/update visiting card");
  console.log("👉 Data received:", req.body);
  try {
    const cardData = req.body;
    const userId = req.user._id;

    const updatedCard = await VisitingCard.findOneAndUpdate(
      { user: userId },
      { ...cardData, user: userId },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    res.status(200).json({
      message: "Visiting card saved successfully.",
      card: updatedCard,
    });
  } catch (error) {
    console.error("Error saving visiting card:", error);
    res.status(500).json({ error: "Server error." });
  }
};

// Get current user's visiting card
export const getMyVisitingCard = async (req, res) => {
   console.log("✅ Received request to get visiting card for:");
  try {
    const card = await VisitingCard.findOne({ user: req.user._id });
    if (!card) return res.status(404).json({ message: "No visiting card found." });
    res.status(200).json(card);
  } catch (error) {
    console.error("Error fetching card:", error);
    res.status(500).json({ error: "Server error." });
  }
};
