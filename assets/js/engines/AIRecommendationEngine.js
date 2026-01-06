/**
 * AIRecommendationEngine.js
 * Generates personalized "AI" explanations and tooltips.
 */

export class AIRecommendationEngine {
  /**
   * Generates a context-aware explanation.
   * @param {string} skillTitle - e.g., "HTML"
   * @param {string} phaseTitle - e.g., "Phase 3: Forms"
   * @param {string} userLevel - "beginner", "intermediate"
   * @param {string} trigger - "why_locked", "why_active", "general_tip"
   * @returns {string} - The AI text.
   */
  getExplanation(skillTitle, phaseTitle, userLevel, trigger) {
    const templates = {
      why_active: [
        `Analysis shows a gap in **${phaseTitle}**. Mastering this is crucial for your ${userLevel} journey.`,
        `Based on your profile, we prioritized **${phaseTitle}** to build momentum.`,
        `AI detects this as your highest ROI learning path right now.`
      ],
      why_locked: [
        `Complete **${skillTitle} - Previous Phase** first. Detailed knowledge builds on foundations.`,
        `This content is locked to prevent cognitive overload. Focus on the active phase!`,
        `Sequential learning ensures better retention. Finish the current step to unlock.`
      ],
      general_tip: [
        `Don't rush. Depth is better than breadth.`,
        `Remember to build the project at the end of this module.`,
        `Consistency is key. Try to complete one topic per day.`
      ]
    };

    const options = templates[trigger] || templates['general_tip'];
    // Randomize for "organic" feel
    const selected = options[Math.floor(Math.random() * options.length)];
    return selected;
  }
}
