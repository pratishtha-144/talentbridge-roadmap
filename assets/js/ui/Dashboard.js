/**
 * Dashboard.js
 * Renders the main domain selection and skill cards.
 */

import { RoadmapView } from './RoadmapView.js';

export class Dashboard {
  constructor(app) {
    this.app = app;
    this.container = document.getElementById('app');
  }

  render() {
    this.container.innerHTML = `
      <header class="header fade-in">
        <h1>TalentBridge AI Roadmap</h1>
        <p>Your personalized path to technical excellence.</p>
      </header>
      <div id="main-content" class="fade-in"></div>
    `;
    this.renderDomains();
  }

  renderDomains() {
    const content = document.getElementById('main-content');
    const { roadmaps } = this.app.state;

    const grid = document.createElement('div');
    grid.className = 'domain-grid';

    Object.values(roadmaps).forEach(domain => {
      const card = document.createElement('div');
      card.className = 'glass-card';
      card.innerHTML = `
        <h2 class="card-title">${domain.title}</h2>
        <p class="card-desc">${domain.description}</p>
        <button class="btn-primary" data-domain="${domain.id}">Explore Career Path</button>
      `;
      
      card.querySelector('button').addEventListener('click', () => {
        this.renderSkillSelection(domain.id);
      });

      grid.appendChild(card);
    });

    content.appendChild(grid);
  }

  renderSkillSelection(domainId) {
    const content = document.getElementById('main-content');
    this.app.state.currentDomain = domainId;
    const domain = this.app.state.roadmaps[domainId];
    const userSkills = this.app.state.userProfile.skills;

    content.innerHTML = `
      <div class="header fade-in">
         <button class="back-btn" style="background:none; color:var(--text-muted); font-size:0.9rem; margin-bottom:1rem;">← Back to Domains</button>
         <h1>${domain.title} Skills</h1>
         <p>Select a skill to view your personalized roadmap.</p>
      </div>
      <div class="skill-grid fade-in"></div>
    `;

    content.querySelector('.back-btn').addEventListener('click', () => this.render());

    const grid = content.querySelector('.skill-grid');

    Object.values(domain.skills).forEach(skill => {
      // Analyze Gap
      const userLevel = userSkills[skill.id] || 'beginner';
      const scanResult = this.app.engines.skillGap.analyzeSkillGap(domainId, skill.id, userLevel);
      
      const card = document.createElement('div');
      card.className = 'glass-card skill-card';
      
      card.innerHTML = `
        <span class="skill-badge badge-${userLevel}">${userLevel}</span>
        <h2 class="card-title">${skill.title}</h2>
        <p class="card-desc">${skill.description}</p>
        
        <div class="ai-reason">
          <span>🤖</span>
          <span>${scanResult.reason}</span>
        </div>

        <button class="btn-primary" style="margin-top: 1rem;">View Roadmap</button>
      `;

      card.querySelector('button').addEventListener('click', () => {
        new RoadmapView(this.app).render(domainId, skill.id, scanResult);
      });

      grid.appendChild(card);
    });
  }
}
