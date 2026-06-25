# Deployment Guide

This guide explains how to deploy the Video Branding Tool to various hosting platforms.

## Prerequisites

Before deploying, ensure:
1. Your logo.png file is in the `/public` folder
2. The application builds successfully: `npm run build`
3. All tests pass and the app works in development mode

## Deployment Options

### Option 1: Vercel (Recommended)

Vercel is the easiest option for deploying Next.js applications.

#### Steps:

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. Follow the prompts to configure your deployment.

5. For production deployment:
```bash
vercel --prod
```

#### Important: Vercel Configuration

The `next.config.ts` file already includes the necessary headers for FFmpeg.wasm:
- `Cross-Origin-Opener-Policy: same-origin`
- `Cross-Origin-Embedder-Policy: require-corp`

These headers are automatically applied by Vercel.

**GitHub Integration:**
- Push your code to GitHub
- Connect your repository in the Vercel dashboard
- Vercel will automatically deploy on every push to main

---

### Option 2: Netlify

Netlify is another great option with similar ease of deployment.

#### Steps:

1. Create a `netlify.toml` file in your project root:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[headers]]
  for = "/*"
  [headers.values]
    Cross-Origin-Opener-Policy = "same-origin"
    Cross-Origin-Embedder-Policy = "require-corp"
```

2. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

3. Login and deploy:
```bash
netlify login
netlify deploy --prod
```

**GitHub Integration:**
- Push your code to GitHub
- Connect your repository in the Netlify dashboard
- Configure build settings:
  - Build command: `npm run build`
  - Publish directory: `.next`

---

### Option 3: Self-Hosted (VPS/Cloud)

For deploying to your own server (AWS, DigitalOcean, etc.):

#### Requirements:
- Node.js 18+ installed
- Nginx or similar web server
- SSL certificate (required for SharedArrayBuffer)

#### Steps:

1. **Build the application:**
```bash
npm run build
```

2. **Transfer files to your server:**
```bash
rsync -avz --exclude 'node_modules' ./ user@your-server:/var/www/video-branding-tool/
```

3. **Install dependencies on server:**
```bash
ssh user@your-server
cd /var/www/video-branding-tool
npm install --production
```

4. **Configure Nginx:**

Create `/etc/nginx/sites-available/video-branding-tool`:

```nginx
server {
    listen 443 ssl http2;
    server_name yourdomain.com;

    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        
        # Required headers for FFmpeg.wasm
        add_header Cross-Origin-Opener-Policy "same-origin" always;
        add_header Cross-Origin-Embedder-Policy "require-corp" always;
    }
}
```

5. **Run the application with PM2:**
```bash
npm install -g pm2
pm2 start npm --name "video-branding-tool" -- start
pm2 save
pm2 startup
```

---

### Option 4: Docker

Deploy using Docker containers.

#### Create `Dockerfile`:

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
RUN npm ci --production
EXPOSE 3000
CMD ["npm", "start"]
```

#### Create `docker-compose.yml`:

```yaml
version: '3.8'
services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
```

#### Deploy:
```bash
docker-compose up -d
```

---

## Important Notes

### Cross-Origin Isolation

FFmpeg.wasm requires Cross-Origin Isolation, which means:

1. **HTTPS is required** - The app will not work over HTTP in production
2. **Headers must be set correctly**:
   - `Cross-Origin-Opener-Policy: same-origin`
   - `Cross-Origin-Embedder-Policy: require-corp`

### Browser Compatibility

Ensure your deployment supports:
- Modern browsers (Chrome 92+, Firefox 90+, Safari 15.2+)
- SharedArrayBuffer
- WebAssembly

### Performance Considerations

- **CDN**: Use a CDN to serve static assets faster
- **Caching**: Configure proper cache headers for static files
- **Compression**: Enable gzip/brotli compression
- **Memory**: Ensure sufficient RAM for video processing (client-side)

### Environment Variables

No environment variables are required for basic deployment. However, you can add:

```env
# Optional: For analytics or monitoring
NEXT_PUBLIC_ANALYTICS_ID=your-analytics-id
```

---

## Testing Your Deployment

After deployment, test:

1. ✅ Upload a video (MP4, MOV, WebM)
2. ✅ Generate branded video
3. ✅ Preview shows correctly
4. ✅ Download works
5. ✅ Logo appears in top-left
6. ✅ Purple gradient appears at bottom
7. ✅ Mobile responsiveness
8. ✅ Dark mode displays correctly

---

## Troubleshooting

### Error: SharedArrayBuffer is not defined

**Cause:** Cross-Origin headers not set correctly

**Fix:** Ensure your hosting platform applies the required headers:
- `Cross-Origin-Opener-Policy: same-origin`
- `Cross-Origin-Embedder-Policy: require-corp`

### Error: Failed to load FFmpeg

**Cause:** HTTPS not enabled or CORS issues

**Fix:** 
- Deploy with HTTPS enabled
- Check browser console for specific errors
- Verify CDN URLs are accessible

### Slow Video Processing

**Cause:** Large video files or limited client resources

**Fix:**
- Recommend users compress videos before upload
- Optimize FFmpeg settings in `lib/videoProcessor.ts`
- Use faster preset: change `"fast"` to `"ultrafast"`

---

## Custom Domain

### Vercel:
1. Go to your project settings
2. Add your custom domain
3. Configure DNS records as instructed
4. SSL is automatically provisioned

### Netlify:
1. Go to Domain Settings
2. Add custom domain
3. Update DNS records
4. SSL is automatically provisioned

---

## Monitoring

Consider adding monitoring for production:

- **Sentry** - Error tracking
- **Google Analytics** - Usage analytics
- **Vercel Analytics** - Performance monitoring
- **LogRocket** - Session replay

---

## Security

- ✅ No backend required - reduced attack surface
- ✅ All processing client-side - no video uploads to server
- ✅ No user data stored
- ✅ No authentication required
- ⚠️ Consider rate limiting if adding API features
- ⚠️ Use CSP headers for additional security

---

## Support

For deployment issues:
- Check the [Next.js Deployment Documentation](https://nextjs.org/docs/deployment)
- Review [FFmpeg.wasm SharedArrayBuffer Guide](https://ffmpegwasm.netlify.app/docs/getting-started/usage)
- Open an issue on the project repository

---

**Recommended:** Start with Vercel for the easiest deployment experience.
