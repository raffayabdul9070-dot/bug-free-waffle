# Quick Start Guide - Capital Cuts

## 🚀 Get Started in 3 Minutes

### Step 1: Install Dependencies (1 minute)
```bash
cd capital-cuts
npm install
```

### Step 2: Start Development Server (30 seconds)
```bash
npm start
```

Your website will automatically open at `http://localhost:3000` 🎉

### Step 3: Explore the Website

#### Customer View
1. **Home Page**: Browse the hero slider and featured products
2. **Products**: Search for "chicken breast" or filter by category
3. **Cart**: Add items and see the cart badge update
4. **Checkout**: Fill the form and place an order
5. **Track Order**: Use the order ID to track your order

#### Admin View
1. Go to: `http://localhost:3000/admin`
2. Password: `admin123`
3. View orders, update statuses, see statistics

## 📝 Customization in 5 Minutes

### 1. Update Your Business Info (2 minutes)

**WhatsApp Number**
- File: `src/components/WhatsAppButton.jsx`
- Line 4: Change `phoneNumber = '923001234567'`

**Contact Details**
- File: `src/pages/Contact.jsx`
- Update phone numbers, email, address (lines 40-70)

**Footer Information**
- File: `src/components/Footer.jsx`
- Update contact info (lines 60-90)

### 2. Change Admin Password (1 minute)

- File: `src/pages/AdminPanel.jsx`
- Line 14: Change `'admin123'` to your password

### 3. Add Your Products (2 minutes)

- File: `src/pages/Products.jsx`
- Find `allProducts` array (line 8)
- Add/edit products following the existing format

## 🎨 Quick Customizations

### Change Colors
File: `src/App.css` (lines 1-10)
```css
--primary-color: #8B0000;      /* Your brand color */
--secondary-color: #2ECC71;    /* Accent color */
--accent-color: #F39C12;       /* Highlights */
```

### Update Hero Slider
File: `src/pages/Home.jsx` (lines 9-30)
- Change images, titles, and descriptions

### Update Offers
File: `src/pages/Home.jsx` (lines 53-73)
- Edit offer titles and descriptions

## 🏗️ Project Structure

```
capital-cuts/
├── src/
│   ├── components/          # Reusable components
│   │   ├── Navbar.jsx       # Top navigation
│   │   ├── Footer.jsx       # Bottom footer
│   │   └── WhatsAppButton.jsx # Floating WhatsApp
│   ├── pages/              # All pages
│   │   ├── Home.jsx        # Landing page
│   │   ├── Products.jsx    # Product catalog
│   │   ├── Cart.jsx        # Shopping cart
│   │   ├── Checkout.jsx    # Checkout form
│   │   ├── TrackOrder.jsx  # Order tracking
│   │   ├── AdminPanel.jsx  # Admin dashboard
│   │   ├── About.jsx       # About page
│   │   └── Contact.jsx     # Contact page
│   └── App.jsx             # Main app component
├── public/
│   └── index.html          # HTML template
└── package.json            # Dependencies
```

## 📦 Production Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify (Free)
1. Go to [netlify.com](https://netlify.com)
2. Drag & drop the `build` folder
3. Done! ✅

Detailed deployment guide: See `DEPLOYMENT.md`

## 🎯 Key Features at a Glance

✅ Beautiful, responsive design  
✅ Product search and filtering  
✅ Shopping cart with localStorage  
✅ Checkout with form validation  
✅ Order tracking system  
✅ Admin panel for order management  
✅ WhatsApp integration  
✅ About and Contact pages  
✅ Cash on Delivery payment  
✅ 100% mobile responsive  

## 🐛 Common Issues

**Port 3000 is already in use?**
```bash
# Kill process on port 3000
npx kill-port 3000
npm start
```

**Module not found?**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Changes not showing?**
```bash
# Clear cache and restart
Ctrl + C  # Stop server
npm start
```

## 📖 Documentation

- **README.md** - Complete project overview
- **FEATURES.md** - All features listed (150+)
- **DEPLOYMENT.md** - Production deployment guide
- **This file** - Quick start guide

## 💡 Pro Tips

1. **Live Reload**: Changes auto-refresh in browser
2. **Console**: Open DevTools (F12) to see any errors
3. **Mobile View**: Use DevTools device toolbar to test mobile
4. **Images**: Replace placeholder images with your actual products
5. **Test Everything**: Try all features before deploying

## 🎉 You're Ready!

Your website is now running locally. Make your customizations, test thoroughly, and deploy when ready!

Need help? Check the detailed guides in:
- README.md
- DEPLOYMENT.md
- FEATURES.md

---

**Happy selling!** 🥩
