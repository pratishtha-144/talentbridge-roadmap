/**
 * RoadmapView.js
 * Renders the detailed, progressive roadmap phases.
 */

export class RoadmapView {
  constructor(app) {
    this.app = app;
    this.container = document.getElementById('app');
  }

  render(domainId, skillId, scanResult) {
    this.app.state.currentSkill = skillId;
    const skill = this.app.state.roadmaps[domainId].skills[skillId];
    
    // Process phases (lock/unlock logic)
    const phases = this.app.engines.filter.processRoadmapState(skill.phases, scanResult.startPhaseId);

    this.container.innerHTML = `
       <div class="header fade-in">
         <button id="back-to-skills" style="background:none; color:var(--text-muted); font-size:0.9rem; margin-bottom:1rem;">← Back to Skills</button>
         <h1>${skill.title} Roadmap</h1>
         <p>Project: <span style="color:var(--accent)">${skill.projectOutput}</span></p>
      </div>
      <div class="timeline-container fade-in" id="timeline"></div>
    `;

    document.getElementById('back-to-skills').addEventListener('click', () => {
      this.app.dashboard.renderSkillSelection(domainId);
    });

    const timeline = document.getElementById('timeline');

    phases.forEach(phase => {
      const node = document.createElement('div');
      node.className = `phase-node ${phase.state === 'active' ? 'active-phase' : ''}`;
      
      const isLocked = phase.state === 'locked';
      const isActive = phase.state === 'active';
      
      // Get AI Hint for this specific phase status
      const aiTrigger = isActive ? 'why_active' : (isLocked ? 'why_locked' : 'general_tip');
      const aiHint = this.app.engines.ai.getExplanation(skill.title, phase.title, 'user', aiTrigger);

      let topicsHtml = phase.topics.map(t => `
        <li class="topic-item">
          <div class="topic-icon"></div>
          <span>${t.title}</span>
        </li>
      `).join('');

      node.innerHTML = `
        <div class="node-marker"></div>
        <div class="node-content">
          <h3 class="phase-title">
            ${phase.title} 
            ${isActive ? '<span style="font-size:0.8em; color:var(--primary)">(Current Focus)</span>' : ''}
            ${phase.state === 'completed' ? '✅' : ''}
            ${isLocked ? '🔒' : ''}
          </h3>
          <ul class="topic-list">
            ${topicsHtml}
          </ul>
          ${isActive ? `
            <div class="ai-reason" style="margin-top:1rem; border-color:var(--success);">
              <span>💡</span>
              <em>AI Tip: ${aiHint}</em>
            </div>
          ` : ''}
        </div>
      `;

      timeline.appendChild(node);
    });
  }
}
