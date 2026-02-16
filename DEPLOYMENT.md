# Deployment Guide for Capital Cuts

## Quick Start (Development)

```bash
cd capital-cuts
npm install
npm start
```

The website will open at `http://localhost:3000`

## 🚀 Deployment Options

### Option 1: Netlify (Recommended - Free)

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Go to [netlify.com](https://www.netlify.com)
   - Sign up/Login
   - Click "Add new site" > "Deploy manually"
   - Drag and drop the `build` folder
   - Your site is live!

3. **Custom Domain** (Optional)
   - Go to Site settings > Domain management
   - Add your custom domain
   - Update DNS records as instructed

### Option 2: Vercel (Free)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   cd capital-cuts
   vercel
   ```

3. **Follow prompts**
   - Login to Vercel
   - Confirm project settings
   - Deploy!

### Option 3: GitHub Pages (Free)

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add to package.json**
   ```json
   "homepage": "https://yourusername.github.io/capital-cuts",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

### Option 4: Traditional Web Hosting

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Upload to hosting**
   - Upload entire `build` folder to your web server
   - Configure web server to serve index.html for all routes

3. **Configure .htaccess** (for Apache)
   ```apache
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteBase /
     RewriteRule ^index\.html$ - [L]
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule . /index.html [L]
   </IfModule>
   ```

## ⚙️ Configuration Before Deployment

### 1. Update WhatsApp Number
File: `src/components/WhatsAppButton.jsx`
```javascript
const phoneNumber = '923001234567'; // Replace with your actual number
```

### 2. Update Contact Information
Files to edit:
- `src/pages/Contact.jsx`
- `src/components/Footer.jsx`

Update:
- Phone numbers
- Email addresses
- Physical address
- Business hours

### 3. Update Admin Password
File: `src/pages/AdminPanel.jsx`
```javascript
if (password === 'admin123') { // Change to a secure password
```

### 4. Configure Products
File: `src/pages/Products.jsx`
- Update product list
- Add/remove products
- Change prices
- Update images

### 5. Update Images
Replace placeholder images with actual product photos:
- Hero slider images
- Product images
- About page images
- News section images

## 🔒 Security Considerations

### Before Going Live:

1. **Change Admin Password**
   - Use a strong, unique password
   - Don't use 'admin123' in production

2. **Secure Admin Route**
   - Consider adding backend authentication
   - Implement proper session management
   - Add rate limiting

3. **Environment Variables**
   - Store sensitive data in env variables
   - Never commit secrets to git

4. **HTTPS**
   - Always use HTTPS in production
   - Most free hosts provide SSL certificates

## 📱 WhatsApp Integration

### Setting Up WhatsApp Business

1. **Get WhatsApp Business Number**
   - Install WhatsApp Business app
   - Register your business number
   - Complete business profile

2. **Update Number in Code**
   ```javascript
   const phoneNumber = '923001234567'; // Format: country code + number
   ```

3. **Test the Integration**
   - Click WhatsApp button
   - Verify message sends correctly
   - Check formatting

## 🗄️ Database Setup (Optional Future Enhancement)

For production, consider adding a backend:

1. **Backend Options**
   - Node.js + Express
   - Firebase
   - Supabase
   - MongoDB Atlas

2. **What to Store**
   - Orders (instead of localStorage)
   - Products
   - Customer information
   - Order status updates

3. **Benefits**
   - Persistent data across devices
   - Admin can access from anywhere
   - Better security
   - Analytics capabilities

## 📊 Analytics Setup (Optional)

### Google Analytics

1. **Get Tracking ID**
   - Go to analytics.google.com
   - Create account
   - Get tracking ID

2. **Add to index.html**
   ```html
   <!-- Global site tag (gtag.js) - Google Analytics -->
   <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'GA_MEASUREMENT_ID');
   </script>
   ```

## 🎯 Performance Optimization

### Before Deployment

1. **Optimize Images**
   - Compress all images
   - Use WebP format
   - Implement lazy loading

2. **Enable Caching**
   - Configure cache headers
   - Use CDN for static assets

3. **Minimize Bundle Size**
   ```bash
   npm run build
   # Check build/static/js for bundle sizes
   ```

## 📋 Pre-Deployment Checklist

- [ ] Admin password changed
- [ ] Contact information updated
- [ ] WhatsApp number configured
- [ ] Product list finalized
- [ ] Images optimized and uploaded
- [ ] Prices verified
- [ ] Test on multiple devices
- [ ] Test all forms
- [ ] Test cart functionality
- [ ] Test order placement
- [ ] Test admin panel
- [ ] Test order tracking
- [ ] Verify links work
- [ ] Check mobile responsiveness
- [ ] Test WhatsApp button
- [ ] SSL certificate configured
- [ ] Custom domain configured (if applicable)
- [ ] Analytics setup (optional)

## 🔄 Updates and Maintenance

### Updating Content

1. **Update Products**
   - Edit `src/pages/Products.jsx`
   - Rebuild: `npm run build`
   - Redeploy

2. **Update Offers**
   - Edit `src/pages/Home.jsx`
   - Find `offers` array
   - Rebuild and redeploy

3. **Update News**
   - Edit `src/pages/Home.jsx`
   - Find `news` array
   - Rebuild and redeploy

### Regular Maintenance

- Update product prices regularly
- Check and respond to contact form submissions
- Monitor order status in admin panel
- Update offers and promotions
- Add new products as needed
- Update news section weekly

## 🆘 Troubleshooting

### Build Errors
```bash
# Clear cache and rebuild
rm -rf node_modules
npm install
npm run build
```

### Routing Issues
- Ensure server is configured for SPA routing
- Add .htaccess or equivalent for your server

### WhatsApp Not Working
- Verify phone number format (country code + number)
- Test on mobile device
- Check WhatsApp Business is active

## 📞 Support

For deployment help:
- React Docs: https://reactjs.org/docs
- Netlify Docs: https://docs.netlify.com
- Vercel Docs: https://vercel.com/docs

---

Good luck with your deployment! 🚀
