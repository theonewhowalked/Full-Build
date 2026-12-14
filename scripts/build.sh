// build.sh - Build script for elevapeps injectables

#!/bin/bash

echo "=== Elevapeps Injectables Build ==="

# Install dependencies
npm install

# Run build
npm run build

# Test injectables
npm run injectables

echo "=== Build Complete ==="
echo "Output directory: dist/"
