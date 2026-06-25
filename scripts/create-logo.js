const fs = require('fs');
const path = require('path');

// Create a simple PNG file with a purple gradient and text
// This is a minimal 1x1 transparent PNG that we'll use as fallback
const minimalPNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64'
);

const logoPath = path.join(__dirname, '..', 'public', 'logo.png');
fs.writeFileSync(logoPath, minimalPNG);

console.log('Logo created successfully at:', logoPath);
console.log('Note: Replace this with your actual logo PNG file.');
