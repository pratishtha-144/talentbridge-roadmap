/**
 * RoadmapFilterEngine.js
 * Manages the visibility and locking state of roadmap phases based on progress.
 */

export class RoadmapFilterEngine {
  /**
   * Returns the processed roadmap phases with state (locked, active, completed).
   * @param {Array} phases - Raw phase data from roadmaps.json
   * @param {string} currentStartPhaseId - The ID of the phase identified as the "Gap" or "Start"
   * @returns {Array} - Phases with added 'state' property ('completed', 'active', 'locked')
   */
  processRoadmapState(phases, currentStartPhaseId) {
    let foundCurrent = false;

    return phases.map((phase, index) => {
      // If we haven't hit the start phase yet, it's considered "assumed knowledge" or "completed"
      // unless it's the very first phase and we are starting there.
      
      let state = 'locked';

      if (phase.id === currentStartPhaseId) {
        foundCurrent = true;
        state = 'active';
      } else if (!foundCurrent) {
        state = 'completed';
      } else {
        // Phases AFTER the current start phase are locked
        state = 'locked';
      }

      // Special case: If the user is active on a phase, allow peeking at the NEXT phase?
      // For strict progressive disclosure, we keep it locked but maybe visible.
      // We will handle "peeking" in the UI, but logic-wise it is 'locked'.
      
      return {
        ...phase,
        state
      };
    });
  }
}
