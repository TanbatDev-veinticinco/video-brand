# Video Branding Tool

A modern web application that allows users to upload videos and automatically generate branded versions with logo and gradient overlays.

## Features

✨ **Video Upload**
- Drag and drop video upload
- Support for MP4, MOV, and WebM formats
- Instant video preview

🎨 **Automatic Branding**
- Logo overlay in top-left corner (20px margin)
- Purple gradient overlay at the bottom (35% of video height)
- Professional branded look

📹 **Video Processing**
- Browser-based processing using FFmpeg.wasm
- No server required - everything runs client-side
- Real-time progress indicator

💾 **Export**
- Download branded video as MP4
- High-quality output with customizable settings

## Tech Stack

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Modern styling
- **FFmpeg.wasm** - Video processing in the browser
- **React Hooks** - State management

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Modern web browser (Chrome, Firefox, Safari, or Edge)

### Installation

1. Navigate to the project directory:
```bash
cd video-branding-tool
```

2. Install dependencies:
```bash
npm install
```

3. **Add your logo**:
   - Place your logo PNG file in the `/public` folder
   - Name it `logo.png`
   - Recommended size: 200x80px to 300x120px
   - Use transparent background for best results

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. **Upload a Video**
   - Drag and drop a video file onto the upload area, or click to browse
   - Supported formats: MP4, MOV, WebM

2. **Generate Branded Video**
   - Click the "Generate Branded Video" button
   - Watch the progress bar as your video is processed
   - Processing happens entirely in your browser

3. **Preview & Download**
   - Compare original and branded videos side-by-side
   - Click "Download Video" to save the branded version
   - Click "Upload New" to process another video

## Project Structure

```
video-branding-tool/
├── app/
│   ├── page.tsx           # Main application page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/
│   ├── VideoUploader.tsx  # Drag & drop upload component
│   ├── VideoPreview.tsx   # Video preview player
│   ├── GenerateButton.tsx # Action button with loading state
│   └── ProcessingProgress.tsx # Progress indicator
├── lib/
│   └── videoProcessor.ts  # FFmpeg video processing logic
├── public/
│   ├── logo.png          # Your logo (replace this!)
│   └── logo.svg          # SVG logo fallback
└── next.config.ts        # Next.js configuration
```

## Customization

### Change Gradient Color

Edit `lib/videoProcessor.ts` and modify the gradient color:

```typescript
// Change from purple (#8B5CF6) to your brand color
"[0:v]drawbox=y=ih*0.65:color=0x8B5CF6@0.8:width=iw:height=ih*0.35:t=fill[v_gradient]",
```

### Adjust Logo Size

Modify the scale parameter in `lib/videoProcessor.ts`:

```typescript
// Change 150 to your desired width
"[1:v]scale=150:-1[logo_scaled]",
```

### Change Logo Position

Modify the overlay coordinates in `lib/videoProcessor.ts`:

```typescript
// Format: overlay=X:Y (20:20 means 20px from top-left)
"[v_gradient][logo_scaled]overlay=20:20",
```

### Adjust Gradient Height

Change the gradient coverage percentage:

```typescript
// Change 0.65 to adjust starting position (0.65 = starts at 65% from top)
// This affects bottom 35% of video
"[0:v]drawbox=y=ih*0.65:color=0x8B5CF6@0.8:width=iw:height=ih*0.35:t=fill[v_gradient]",
```

## Browser Compatibility

This application requires:
- SharedArrayBuffer support
- Cross-Origin Isolation
- Modern JavaScript features

Supported browsers:
- Chrome/Edge 92+
- Firefox 90+
- Safari 15.2+

## Performance

- **Processing Speed**: Depends on video length and device performance
- **File Size Limit**: No hard limit, but larger files take longer to process
- **Recommended**: Videos under 100MB for best experience
- **Memory Usage**: Processing happens in-browser, so available RAM affects performance

## Troubleshooting

### FFmpeg fails to load
- Ensure you're using a modern browser
- Check browser console for CORS or SharedArrayBuffer errors
- Try using HTTPS instead of HTTP

### Video processing is slow
- Reduce video resolution before upload
- Use shorter video clips
- Close other browser tabs to free up resources

### Logo doesn't appear
- Verify `logo.png` exists in the `/public` folder
- Check that the logo has a transparent background
- Ensure the logo file is a valid PNG

## Building for Production

```bash
npm run build
npm start
```

The app will be available at [http://localhost:3000](http://localhost:3000)

## Deployment

This application can be deployed to:
- Vercel (recommended for Next.js)
- Netlify
- Any static hosting with Next.js support

**Important**: Ensure your hosting provider supports:
- Cross-Origin Isolation headers
- SharedArrayBuffer

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues or questions, please open an issue on the GitHub repository.

---

Built with ❤️ using Next.js and FFmpeg.wasm
