/**
 * SkillGapEngine.js
 * Analyzes user skill levels to identify gaps and personalized starting points.
 */

export class SkillGapEngine {
  constructor(roadmaps) {
    this.roadmaps = roadmaps;
  }

  /**
   * Identifies the current phase for a user in a specific skill.
   * @param {string} domainId - 'frontend' or 'backend'
   * @param {string} skillId - 'html', 'css', etc.
   * @param {string} userLevel - 'beginner', 'intermediate', 'advanced'
   * @returns {object} - { status: 'gap' | 'mastered' | 'focus', startPhaseId: string, reason: string }
   */
  analyzeSkillGap(domainId, skillId, userLevel) {
    const skillConfig = this.roadmaps[domainId].skills[skillId];
    if (!skillConfig) return null;

    // Logic: Map user level to a starting phase
    // beginner -> Phase 1
    // intermediate -> Phase 3 (Assume 1 & 2 are mastered but need review)
    // advanced -> Phase 4 (Polish & Projects)

    let startPhaseId = skillConfig.phases[0].id;
    let status = "focus";
    let reason = "Start your journey here.";

    if (userLevel === "beginner") {
      startPhaseId = skillConfig.phases[0].id; // Phase 1
      status = "focus";
      reason = "Foundations are critical for beginners.";
    } else if (userLevel === "intermediate") {
      startPhaseId = skillConfig.phases[2].id; // Phase 3
      status = "gap";
      reason = "You have basics covered. Time to master advanced concepts.";
    } else if (userLevel === "advanced") {
      startPhaseId = skillConfig.phases[skillConfig.phases.length - 1].id; // Last phase
      status = "polish";
      reason = "Refine your skills with advanced optimization and SEO.";
    }

    return {
      status,
      startPhaseId,
      reason,
    };
  }
}
