// build.js - Main build script for elevapeps injectables

const fs = require('fs');
const path = require('path');

class Build {
  constructor() {
    this.buildDir = Path.resolve();
    this.outputDir = Path.join(this.buildDir, 'dist');
  }

  async build() {
    // Create output directory
    fs.mkdirSync(this.outputDir, { recursive: true });

    // Copy injectables modules
    const injectablesDir = Path.join(this.buildDir, 'src', 'injectables');
    const files = [
      'relay-config.js',
      'skills-auto-create.js',
      'hosted-preview-upload.js'
    ];

    for (const file of files) {
      const srcPath = Path.join(injectablesDir, file);
      const destPath = Path.join(this.outputDir, file);
      fs.copyFileSync(srcPath, destPath);
    }

    // Create build manifest
    this.createManifest();

    console.log('Build complete! Output:', this.outputDir);
    return this.outputDir;
  }

  createManifest() {
    const manifest = {
      version: '1.0.0',
      builtAt: new Date().toISOString(),
      files: [
        'relay-config.js',
        'skills-auto-create.js',
        'hosted-preview-upload.js'
      ],
      config: require('./src/injectables/relay-config')
    };

    fs.writeFileSync(
      Path.join(this.outputDir, 'BUILD_MANIFEST.json'),
      JSON.stringify(manifest, null, 2)
    );
  }
}

const build = new Build();
build.build().catch(console.error);
