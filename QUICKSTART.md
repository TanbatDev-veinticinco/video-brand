# Quick Start Guide

Get your Video Branding Tool up and running in 5 minutes!

## Prerequisites

- Node.js 18 or higher installed
- Modern web browser (Chrome, Firefox, Safari, or Edge)

## Installation

```bash
# Navigate to project directory
cd video-branding-tool

# Install dependencies
npm install
```

## Add Your Logo

**Option 1: Use the Logo Generator**

1. Open `public/create-logo.html` in your browser
2. Click "Download logo.png"
3. Save to the `/public` folder

**Option 2: Use Your Own Logo**

1. Prepare your logo as a PNG file (200x80px to 300x120px recommended)
2. Ensure it has a transparent background
3. Save it as `logo.png` in the `/public` folder

## Run the Application

```bash
# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Test the Application

1. **Upload a Video**
   - Drag and drop a video file, or click to browse
   - Supported: MP4, MOV, WebM

2. **Generate Branded Video**
   - Click "Generate Branded Video"
   - Wait for processing (progress bar shows status)

3. **Preview & Download**
   - Compare original vs branded video
   - Click "Download Video" to save

## What to Expect

Your branded video will have:
- ✅ Your logo in the top-left corner (20px margin)
- ✅ Purple gradient overlay at the bottom (35% of video)
- ✅ High-quality MP4 output
- ✅ Original audio preserved

## Troubleshooting

### FFmpeg not loading?
- Make sure you're using **HTTPS** (required in production)
- In development (localhost), HTTP is fine
- Check browser console for errors

### Logo not appearing?
- Verify `logo.png` exists in `/public` folder
- Check that it's a valid PNG file
- Try the logo generator in `public/create-logo.html`

### Video processing is slow?
- Processing happens in your browser, not on a server
- Large videos take longer (especially on slower devices)
- Try with a shorter test video first

### Browser not supported?
- Use Chrome 92+, Firefox 90+, or Safari 15.2+
- Older browsers don't support SharedArrayBuffer

## Next Steps

- **Customize**: See [DEVELOPMENT.md](DEVELOPMENT.md) for customization options
- **Deploy**: See [DEPLOYMENT.md](DEPLOYMENT.md) for deployment instructions
- **Learn More**: See [README.md](README.md) for full documentation

## Example Videos for Testing

Don't have a test video? Use these resources:

- [Pexels Free Videos](https://www.pexels.com/videos/)
- [Pixabay Free Videos](https://pixabay.com/videos/)
- [Sample Videos](https://sample-videos.com/)

Use short clips (5-15 seconds) for quick testing.

## Common Workflows

### Basic Branding
1. Upload video → Generate → Download
2. Takes 10-30 seconds depending on video length

### Batch Processing
1. Process first video
2. Click "Upload New"
3. Repeat for each video

### Testing Changes
1. Make code changes
2. Save file (hot reload automatic)
3. Upload test video
4. Generate and verify

## Get Help

- Check the [README.md](README.md) for detailed documentation
- Review [DEVELOPMENT.md](DEVELOPMENT.md) for customization
- Open an issue on GitHub for bugs

---

**Ready to brand your videos!** 🎬✨
