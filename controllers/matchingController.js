const Item = require("../models/Item");

const calculateTextSimilarity = (text1, text2) => {
  if (!text1 || !text2) return 0;

  const words1 = new Set(
    text1.toLowerCase().split(/\W+/).filter(Boolean)
  );

  const words2 = new Set(
    text2.toLowerCase().split(/\W+/).filter(Boolean)
  );

  const commonWords = [...words1].filter(word =>
    words2.has(word)
  );

  const allWords = new Set([...words1, ...words2]);

  return allWords.size === 0
    ? 0
    : commonWords.length / allWords.size;
};

const calculateDateSimilarity = (date1, date2) => {
  const daysDifference = Math.abs(
    new Date(date1) - new Date(date2)
  ) / (1000 * 60 * 60 * 24);

  return Math.max(0, 1 - daysDifference / 30);
};

const calculateMatchScore = (lostItem, foundItem) => {
  const nameScore = calculateTextSimilarity(
    lostItem.itemName,
    foundItem.itemName
  );

  const categoryScore =
    lostItem.category.toLowerCase() ===
    foundItem.category.toLowerCase() ? 1 : 0;

  const descriptionScore = calculateTextSimilarity(
    lostItem.description,
    foundItem.description
  );

  const locationScore = calculateTextSimilarity(
    lostItem.location,
    foundItem.location
  );

  const dateScore = calculateDateSimilarity(
    lostItem.date,
    foundItem.date
  );

  const totalScore =
    nameScore * 25 +
    categoryScore * 20 +
    descriptionScore * 20 +
    locationScore * 20 +
    dateScore * 15;

  return {
    matchScore: Math.round(totalScore),
    breakdown: {
      itemName: Math.round(nameScore * 25),
      category: Math.round(categoryScore * 20),
      description: Math.round(descriptionScore * 20),
      location: Math.round(locationScore * 20),
      date: Math.round(dateScore * 15)
    }
  };
};

const findMatches = async (req, res) => {
  try {
    const lostItem = await Item.findById(req.params.id);

    if (!lostItem) {
      return res.status(404).json({
        success: false,
        message: "Lost item not found"
      });
    }

    if (lostItem.type !== "lost") {
      return res.status(400).json({
        success: false,
        message: "Matching is available for lost items only"
      });
    }

    const foundItems = await Item.find({
      type: "found",
      status: "active"
    });

    const matches = foundItems
      .map(foundItem => {
        const result = calculateMatchScore(lostItem, foundItem);

        return {
          item: foundItem,
          matchScore: result.matchScore,
          breakdown: result.breakdown
        };
      })
      .filter(match =>
        match.breakdown.itemName >= 8 &&
        match.matchScore >= 30
      )
      .sort((a, b) => b.matchScore - a.matchScore);

    return res.status(200).json({
      success: true,
      lostItem: lostItem.itemName,
      totalMatches: matches.length,
      matches
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  findMatches
};