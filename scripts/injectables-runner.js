// injectables-runner.js - Runner for elevapeps injectables

const relayConfig = require('../src/injectables/relay-config');
const SkillsAutoCreator = require('../src/injectables/skills-auto-create');

async function runInjectables() {
  console.log('=== Running Elevapeps Injectables ===\n');
  
  const creator = new SkillsAutoCreator();
  
  // Create injectable skills
  await creator.createSkill('_background_review_preflight', 
    'Guards only edit/patch/delete operations, not create');
  await creator.createSkill('_security_scan_skill', 'No-op unless guard enabled');
  
  // Inject into session
  const injected = await creator.injectIntoSession('main');
  console.log('Injected skills:', injected);
  console.log('\n=== Injectables Running Successfully ===');
}

runInjectables().catch(console.error);
