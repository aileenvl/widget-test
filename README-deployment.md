# 🚀 Orama Widget Deployment Guide

## 📋 Quick Start

Your widget has been built and is ready for deployment! The file `dist/orama-widget.umd.js` contains your complete widget.

## 🧪 Local Testing

### Option 1: Simple HTTP Server (Recommended)

```bash
# Using Python (usually pre-installed)
cd /Users/aileenvillanueva/Documents/code/orama/websiteOptions
python3 -m http.server 8000

# Using Node.js (if you have npx)
npx serve .

# Using PHP (if available)
php -S localhost:8000
```

Then open: http://localhost:8000/test-local.html

### Option 2: Live Server (VS Code Extension)

1. Install the "Live Server" extension in VS Code
2. Right-click on `test-local.html`
3. Select "Open with Live Server"

## 🌐 CDN Hosting Options

### Option 1: Vercel (Recommended - Free & Easy)

1. **Deploy to Vercel:**

   ```bash
   # Install Vercel CLI
   npm install -g vercel

   # Deploy (run from your project root)
   vercel
   ```

2. **Your widget will be available at:**

   ```
   https://your-project-name.vercel.app/dist/orama-widget.umd.js
   ```

3. **Use in websites:**
   ```html
   <script src="https://your-project-name.vercel.app/dist/orama-widget.umd.js"></script>
   <script>
     OramaWidget.render(document.getElementById("search-widget"), {
       projectId: "your-project-id",
       apiKey: "your-api-key",
     });
   </script>
   ```

### Option 2: Cloudflare R2 + Custom Domain

1. **Upload to R2:**

   - Create an R2 bucket
   - Upload `dist/orama-widget.umd.js`
   - Set up custom domain

2. **CDN URL:**
   ```
   https://cdn.yourdomain.com/orama-widget.umd.js
   ```

### Option 3: AWS S3 + CloudFront

1. **S3 Setup:**

   ```bash
   # Upload to S3
   aws s3 cp dist/orama-widget.umd.js s3://your-bucket-name/widgets/
   aws s3api put-object-acl --bucket your-bucket-name --key widgets/orama-widget.umd.js --acl public-read
   ```

2. **CloudFront Distribution:**
   - Create CloudFront distribution pointing to your S3 bucket
   - Your CDN URL: `https://d123456789.cloudfront.net/widgets/orama-widget.umd.js`

### Option 4: GitHub Pages (Free)

1. **Setup:**

   - Push your code to GitHub
   - Enable GitHub Pages in repository settings
   - Set source to main branch

2. **CDN URL:**
   ```
   https://yourusername.github.io/your-repo-name/dist/orama-widget.umd.js
   ```

## 📦 Widget Integration Examples

### Basic Implementation

```html
<!DOCTYPE html>
<html>
  <head>
    <title>My Website</title>
  </head>
  <body>
    <!-- Your website content -->

    <!-- Widget container -->
    <div id="orama-search"></div>

    <!-- Load widget -->
    <script src="https://your-cdn-url.com/orama-widget.umd.js"></script>
    <script>
      OramaWidget.render(document.getElementById("orama-search"), {
        projectId: "your-project-id",
        apiKey: "your-api-key",
        placeholder: "Search documentation...",
      });
    </script>
  </body>
</html>
```

### WordPress Integration

```html
<!-- Add to your theme's footer.php or use a custom HTML block -->
<div id="orama-widget-wp"></div>
<script src="https://your-cdn-url.com/orama-widget.umd.js"></script>
<script>
  document.addEventListener("DOMContentLoaded", function () {
    OramaWidget.render(document.getElementById("orama-widget-wp"), {
      projectId: "your-project-id",
      apiKey: "your-api-key",
      position: "top-right",
    });
  });
</script>
```

### Webflow Integration

```html
<!-- Add to Page Settings > Custom Code > Before </body> tag -->
<div id="webflow-orama-search"></div>
<script src="https://your-cdn-url.com/orama-widget.umd.js"></script>
<script>
  window.addEventListener("load", function () {
    OramaWidget.render(document.getElementById("webflow-orama-search"), {
      projectId: "your-project-id",
      apiKey: "your-api-key",
      className: "webflow-search-widget",
    });
  });
</script>
```

## ⚡ Performance Optimization

### 1. Enable Compression

Ensure your CDN/server serves the widget with gzip compression:

```nginx
# Nginx example
location ~* \.js$ {
    gzip on;
    gzip_types application/javascript;
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

### 2. Add Cache Headers

```
Cache-Control: public, max-age=31536000, immutable
```

### 3. Use a CDN with Global Edge Locations

- Cloudflare
- AWS CloudFront
- Vercel Edge Network

## 🔧 Widget Configuration Options

```javascript
OramaWidget.render(container, {
  // Required
  projectId: "your-orama-project-id",
  apiKey: "your-orama-api-key",

  // Optional
  readUrl: "https://your-orama-endpoint.com", // Custom endpoint
  placeholder: "Search...", // Input placeholder
  position: "default" | "top-right", // Widget position
  className: "custom-css-class", // Additional CSS class
});
```

## 🚨 Important Notes

1. **CORS**: Make sure your CDN serves the widget with proper CORS headers
2. **HTTPS**: Always use HTTPS for production deployments
3. **API Keys**: Keep your API keys secure and consider environment-specific keys
4. **Versioning**: Consider versioning your widget files for cache busting
5. **Fallbacks**: Implement error handling for when the widget fails to load

## 📊 Monitoring & Analytics

Consider adding monitoring for:

- Widget load times
- API response times
- Error rates
- User engagement metrics

## 🔄 Continuous Deployment

### GitHub Actions Example

```yaml
name: Deploy Widget
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm install
      - run: npm run build
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
```

## 📞 Support

For issues with the widget, check:

1. Browser console for JavaScript errors
2. Network tab for failed requests
3. Orama API status
4. Widget configuration parameters
