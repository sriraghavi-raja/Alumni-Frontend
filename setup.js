#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Setting up Alumni Management App...\n');

// Check if node_modules exists
if (!fs.existsSync('node_modules')) {
  console.log('📦 Installing dependencies...');
  try {
    execSync('npm install', { stdio: 'inherit' });
    console.log('✅ Dependencies installed successfully!\n');
  } catch (error) {
    console.error('❌ Failed to install dependencies:', error.message);
    process.exit(1);
  }
} else {
  console.log('✅ Dependencies already installed!\n');
}

// Check if assets/fonts directory exists
const fontsDir = path.join(__dirname, 'assets', 'fonts');
if (!fs.existsSync(fontsDir)) {
  console.log('📁 Creating fonts directory...');
  fs.mkdirSync(fontsDir, { recursive: true });
  console.log('✅ Fonts directory created!\n');
} else {
  console.log('✅ Fonts directory already exists!\n');
}

// Create placeholder font files if they don't exist
const fontFiles = [
  'Inter-Regular.ttf',
  'Inter-Medium.ttf',
  'Inter-SemiBold.ttf',
  'Inter-Bold.ttf'
];

fontFiles.forEach(fontFile => {
  const fontPath = path.join(fontsDir, fontFile);
  if (!fs.existsSync(fontPath)) {
    console.log(`⚠️  Please add ${fontFile} to assets/fonts/ directory`);
  }
});

console.log('🎉 Setup complete!');
console.log('\n📋 Next steps:');
console.log('1. Add Inter font files to assets/fonts/ directory');
console.log('2. Update BASE_URL in src/services/authService.js to match your backend');
console.log('3. Run "npm start" to start the development server');
console.log('\n🔗 For more information, check the README.md file');
