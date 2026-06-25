# Development Guide

This guide covers development workflows, customization, and advanced features for the Video Branding Tool.

## Development Setup

### Initial Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

### Development Server

The development server includes:
- Hot reload for instant feedback
- Error overlay for debugging
- TypeScript type checking
- Fast Refresh for React components

## Project Architecture

### Tech Stack

- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS
- **FFmpeg.wasm**: Browser-based video processing
- **React Hooks**: State management

### Folder Structure

```
video-branding-tool/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Main application page (video upload & processing)
│   ├── layout.tsx         # Root layout with metadata
│   └── globals.css        # Global styles and Tailwind imports
├── components/            # React components
│   ├── VideoUploader.tsx  # Drag & drop upload component
│   ├── VideoPreview.tsx   # Video preview player
│   ├── GenerateButton.tsx # Action button with loading state
│   └── ProcessingProgress.tsx # Progress bar with status
├── lib/                   # Business logic
│   └── videoProcessor.ts  # FFmpeg video processing logic
├── public/                # Static assets
│   ├── logo.png          # Brand logo (replace this!)
│   ├── logo.svg          # SVG fallback
│   └── create-logo.html  # Logo generator tool
├── scripts/               # Utility scripts
│   └── create-logo.js    # Node.js logo generator
└── next.config.ts        # Next.js configuration
```

## Key Components

### 1. VideoUploader Component

**Purpose**: Handle video file upload via drag & drop or file picker

**Features**:
- Drag and drop support
- File type validation (MP4, MOV, WebM)
- Visual feedback during drag
- Responsive design

**Customization**:
```typescript
// Add more file types
const validTypes = ["video/mp4", "video/quicktime", "video/webm", "video/avi"];

// Change max file size
if (file.size > 100 * 1024 * 1024) { // 100MB
  alert("File too large");
  return;
}
```

### 2. VideoPreview Component

**Purpose**: Display video with custom styling

**Features**:
- Aspect ratio preservation
- Native video controls
- Labeled sections (Original vs Processed)

**Customization**:
```typescript
// Change aspect ratio
<div className="relative aspect-video"> // Change to aspect-square, aspect-[9/16], etc.
```

### 3. ProcessingProgress Component

**Purpose**: Show real-time processing progress

**Features**:
- Percentage display
- Animated progress bar
- Status indicators for each step

**Customization**:
```typescript
// Add more status steps
<div className="flex items-center gap-2 text-sm text-gray-400">
  <div className={`w-2 h-2 rounded-full ${progress > 60 ? "bg-green-500" : "bg-gray-500"}`}/>
  <span>Your custom step</span>
</div>
```

### 4. GenerateButton Component

**Purpose**: Trigger video processing with visual feedback

**Features**:
- Loading spinner
- Disabled state
- Gradient background

## Video Processing Deep Dive

### FFmpeg.wasm Integration

Located in `lib/videoProcessor.ts`

#### How It Works

1. **Load FFmpeg**: Download and initialize FFmpeg.wasm (~30MB)
2. **Load Video**: Fetch video blob and write to virtual filesystem
3. **Load Logo**: Fetch logo and write to virtual filesystem
4. **Process**: Execute FFmpeg command with filters
5. **Export**: Read output file and create download URL
6. **Cleanup**: Remove temporary files

#### FFmpeg Command Breakdown

```typescript
const ffmpegCommand = [
  "-i", "input.mp4",           // Input video
  "-i", "logo.png",            // Input logo
  "-filter_complex", [
    // Create gradient overlay (6 layers for smooth transition)
    "[0:v]drawbox=y=ih*0.90:color=0x8B5CF6@0.9:width=iw:height=ih*0.10:t=fill," +
    "[1:v]scale=150:-1[logo_scaled]",  // Scale logo
    "[v_gradient][logo_scaled]overlay=20:20",  // Position logo
  ].join(","),
  "-map", "0:a?",             // Copy audio if exists
  "-c:a", "copy",             // Don't re-encode audio
  "-c:v", "libx264",          // H.264 video codec
  "-preset", "fast",          // Encoding speed
  "-crf", "23",               // Quality (lower = better, 18-28 recommended)
  "output.mp4"
];
```

### Customizing Video Processing

#### Change Gradient Color

```typescript
// Purple (#8B5CF6) -> Blue (#3B82F6)
"drawbox=y=ih*0.90:color=0x3B82F6@0.9:width=iw:height=ih*0.10:t=fill"

// RGB to Hex: #RRGGBB -> 0xRRGGBB
// Alpha: @0.0 (transparent) to @1.0 (opaque)
```

#### Adjust Gradient Height

```typescript
// Current: Bottom 35% (starts at 65%)
// Change to bottom 50%:
"drawbox=y=ih*0.50:color=0x8B5CF6@0.9:..."
```

#### Change Logo Size

```typescript
// Current: 150px width
"[1:v]scale=150:-1[logo_scaled]"

// Larger: 200px width
"[1:v]scale=200:-1[logo_scaled]"

// Keep aspect ratio with -1 for height
```

#### Change Logo Position

```typescript
// Current: Top-left (20, 20)
"overlay=20:20"

// Top-right: overlay=W-w-20:20
// Bottom-left: overlay=20:H-h-20
// Bottom-right: overlay=W-w-20:H-h-20
// Center: overlay=(W-w)/2:(H-h)/2
```

#### Adjust Video Quality

```typescript
// Higher quality (larger file): CRF 18
"-crf", "18"

// Lower quality (smaller file): CRF 28
"-crf", "28"

// Faster encoding (lower quality):
"-preset", "ultrafast"

// Better compression (slower):
"-preset", "slow"
```

#### Add More Overlays

```typescript
// Add text overlay
"drawtext=text='Branded Video':fontsize=24:fontcolor=white:x=10:y=10"

// Add timestamp
"drawtext=text='%{localtime}':fontsize=20:fontcolor=white:x=10:y=H-30"

// Add border
"drawbox=x=0:y=0:w=iw:h=ih:color=purple@0.8:t=2"
```

## Styling and Theming

### Tailwind Configuration

The project uses Tailwind CSS v4. Customize in `app/globals.css`:

```css
@theme {
  --color-brand: #8B5CF6;  /* Purple */
  --color-accent: #EC4899; /* Pink */
}
```

### Dark Mode

The app is designed with a dark theme. To add light mode:

```typescript
// Add to layout.tsx
<html lang="en" className="dark">

// Update component styles
className="bg-gray-900 dark:bg-white"
```

### Custom Animations

Add to `tailwind.config.ts`:

```typescript
module.exports = {
  theme: {
    extend: {
      animation: {
        'slide-in': 'slideIn 0.3s ease-out',
      },
      keyframes: {
        slideIn: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(0)' },
        },
      },
    },
  },
};
```

## TypeScript Types

### Video Processor Types

```typescript
type VideoProcessorOptions = {
  logoScale?: number;       // Default: 150
  logoPosition?: {          // Default: { x: 20, y: 20 }
    x: number;
    y: number;
  };
  gradientColor?: string;   // Default: "0x8B5CF6"
  gradientOpacity?: number; // Default: 0.9
  quality?: number;         // CRF value, default: 23
  preset?: string;          // Default: "fast"
};
```

### Component Types

```typescript
interface VideoUploaderProps {
  onVideoUpload: (videoUrl: string) => void;
  maxSize?: number;          // Max file size in bytes
  acceptedFormats?: string[]; // MIME types
}
```

## Testing

### Manual Testing Checklist

- [ ] Upload MP4 video
- [ ] Upload MOV video
- [ ] Upload WebM video
- [ ] Drag and drop upload
- [ ] Click to browse upload
- [ ] Generate branded video
- [ ] Preview original video
- [ ] Preview processed video
- [ ] Download processed video
- [ ] Upload new video
- [ ] Check logo position
- [ ] Check gradient overlay
- [ ] Mobile responsive design
- [ ] Error handling (invalid file)
- [ ] Large file handling (>50MB)

### Performance Testing

```typescript
// Add performance monitoring
const startTime = performance.now();
await processVideo(videoUrl, onProgress);
const endTime = performance.now();
console.log(`Processing took ${(endTime - startTime) / 1000}s`);
```

## Debugging

### FFmpeg Logs

```typescript
// In videoProcessor.ts
ffmpeg.on("log", ({ message, type }) => {
  console.log(`[${type}] ${message}`);
});
```

### Common Issues

**Issue**: FFmpeg not loading
- Check browser console for errors
- Verify HTTPS is used
- Check Cross-Origin headers

**Issue**: Video not processing
- Check video codec (must be compatible with browser)
- Verify logo.png exists
- Check FFmpeg command syntax

**Issue**: Logo not appearing
- Verify logo.png path
- Check logo file format
- Increase logo size in scale filter

## Advanced Features

### Add Watermark Animation

```typescript
// Add fade-in effect to logo
"[logo_scaled]fade=t=in:st=0:d=1[logo_fade]"
```

### Add Multiple Logos

```typescript
// Load second logo
const logo2Data = await fetchFile("/logo2.png");
await ffmpegInstance.writeFile("logo2.png", logo2Data);

// Add to filter
"[logo1]overlay=20:20[v1]," +
"[v1][logo2]overlay=W-w-20:20"
```

### Video Analytics

```typescript
// Track processing metrics
const metrics = {
  videoSize: file.size,
  processingTime: endTime - startTime,
  videoFormat: file.type,
};

// Send to analytics
fetch('/api/analytics', {
  method: 'POST',
  body: JSON.stringify(metrics),
});
```

### Batch Processing

```typescript
const processMultiple = async (videos: string[]) => {
  const results = await Promise.all(
    videos.map(video => processVideo(video, onProgress))
  );
  return results;
};
```

## Performance Optimization

### Lazy Load FFmpeg

```typescript
// Only load when needed
const [ffmpegLoaded, setFFmpegLoaded] = useState(false);

useEffect(() => {
  if (originalVideo && !ffmpegLoaded) {
    loadFFmpeg(setProgress).then(() => setFFmpegLoaded(true));
  }
}, [originalVideo]);
```

### Web Worker for Processing

```typescript
// Move FFmpeg to Web Worker for better performance
const worker = new Worker(new URL('./worker.ts', import.meta.url));
worker.postMessage({ video: videoData });
```

### Optimize Bundle Size

```bash
# Analyze bundle
npm run build
npx @next/bundle-analyzer
```

## Contributing

### Code Style

- Use TypeScript for type safety
- Follow Airbnb React style guide
- Use functional components with hooks
- Add comments for complex logic

### Commit Messages

```
feat: Add video rotation feature
fix: Fix logo positioning bug
docs: Update README
style: Format code
refactor: Simplify video processing
test: Add upload component tests
```

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [FFmpeg.wasm Documentation](https://ffmpegwasm.netlify.app/)
- [FFmpeg Filters Guide](https://ffmpeg.org/ffmpeg-filters.html)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

Happy coding! 🚀
