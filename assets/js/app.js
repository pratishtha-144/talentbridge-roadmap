/**
 * app.js
 * Main entry point for the TalentBridge AI Roadmap.
 */

import { SkillGapEngine } from './engines/SkillGapEngine.js';
import { RoadmapFilterEngine } from './engines/RoadmapFilterEngine.js';
import { AIRecommendationEngine } from './engines/AIRecommendationEngine.js';
import { Dashboard } from './ui/Dashboard.js';

class App {
  constructor() {
    this.state = {
      roadmaps: null,
      userProfile: null,
      currentDomain: null,
      currentSkill: null
    };

    this.engines = {
      skillGap: null,
      filter: new RoadmapFilterEngine(),
      ai: new AIRecommendationEngine()
    };
  }

  async init() {
    console.log('Initializing TalentBridge AI Roadmap...');
    
    // Load Data
    try {
      const [roadmapsRes, profileRes] = await Promise.all([
        fetch('./assets/js/data/roadmaps.json'),
        fetch('./assets/js/data/userProfile.json')
      ]);

      this.state.roadmaps = await roadmapsRes.json();
      this.state.userProfile = await profileRes.json();
      
      this.engines.skillGap = new SkillGapEngine(this.state.roadmaps);

      // Initialize Dashboard
      this.dashboard = new Dashboard(this);
      this.dashboard.render();

    } catch (e) {
      console.error('Failed to load data:', e);
      document.body.innerHTML = '<h1 style="color:white; text-align:center;">Error loading application data.</h1>';
    }
  }
}

// Start App
window.app = new App();
window.app.init();
