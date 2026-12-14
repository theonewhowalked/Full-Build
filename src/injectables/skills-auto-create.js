// skills-auto-create.js - Auto-creates skills with <=1024-char descriptions

const fs = require('fs');
const path = require('path');

class SkillsAutoCreator {
  constructor() {
    this.skillCache = new Map();
  }

  async createSkill(name, description) {
    if (description.length > 1024) {
      throw new Error(`Description for ${name} exceeds 1024 characters`);
    }

    const skillData = {
      name,
      description,
      createdAt: new Date().toISOString(),
      autoCreated: true
    };

    this.skillCache.set(name, skillData);
    return skillData;
  }

  async injectIntoSession(sessionId) {
    const sessionDir = path.join(process.cwd(), '.sessions', sessionId);
    fs.mkdirSync(sessionDir, { recursive: true });

    const injectedSkills = [];
    
    for (const [name, skill] of this.skillCache) {
      const filePath = path.join(sessionDir, `${name}.json`);
      fs.writeFileSync(filePath, JSON.stringify(skill, null, 2));
      injectedSkills.push(name);
    }

    return injectedSkills;
  }

  getInjectedSkills() {
    return Array.from(this.skillCache.values());
  }
}

module.exports = SkillsAutoCreator;
