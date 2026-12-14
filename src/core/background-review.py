// background-review.py - Background review with replay of raw conversation

import subprocess
import json
from pathlib import Path

def run_background_review():
    """Replay raw conversation under skills-only whitelist"""
    
    # Load relay config
    config_path = Path('src/injectables/relay-config.js')
    with open(config_path) as f:
        config = json.loads(f.read())
    
    # Create session directory
    session_dir = Path('.sessions') / 'main'
    session_dir.mkdir(exist_ok=True)
    
    # Execute background review script
    script = '''
const relayConfig = require('./src/injectables/relay-config');
const SkillsAutoCreator = require('./src/injectables/skills-auto-create');

async function main() {
  const creator = new SkillsAutoCreator();
  
  // Create sample skills
  await creator.createSkill('_background_review_preflight', 
    'Guards only edit/patch/delete operations, not create');
  await creator.createSkill('_security_scan_skill', 'No-op unless guard enabled');
  
  // Inject into session
  const injected = await creator.injectIntoSession('main');
  console.log('Injected skills:', injected);
}

main().catch(console.error);
'''
    
    subprocess.run(['node', '-e', script], check=True)

if __name__ == '__main__':
    run_background_review()
