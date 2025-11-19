# PortPlateAI - Quick Setup Guide

## 🚀 Fast Start (3 Steps)

### 1. Install Dependencies
```bash
cd portplateai
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open Browser
Navigate to: `http://localhost:5173`

That's it! The app should now be running.

## 📦 What's Included

✅ Complete React + Vite setup  
✅ TailwindCSS configured  
✅ All 4 pages implemented:
  - Dashboard (/)
  - AI Insights (/ai-insights)
  - Simulation (/simulation)
  - About (/about)  
✅ Sample CSV data loaded  
✅ All components ready to use  
✅ Responsive design  
✅ Mock AI responses  
✅ Spoilage simulation logic  

## 🔧 Common Commands

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Clean install
rm -rf node_modules package-lock.json
npm install
```

## 📝 Next Steps

### 1. Update Your Information
Edit `src/pages/About.jsx`:
- Line 135: Replace `[Your Name]` with your name
- Line 137: Replace `[Your Team Name]` with your team

### 2. Connect Backend API
Edit `src/pages/AIInsights.jsx`:
- Replace `handleAIQuery` function with actual API call
- Update endpoint URL to your backend

### 3. Add Your CSV Data
Replace `src/data/commodities.csv` with your actual data
- Keep the same column structure
- Ensure no extra commas or formatting issues

## 🎨 Customization Tips

### Change Colors
Edit `tailwind.config.js` - modify the primary color palette

### Add More Charts
Edit `src/components/CommodityCharts.jsx` - Recharts supports many chart types

### Modify Simulation Logic
Edit `src/pages/Simulation.jsx` - update `calculateSpoilage` function

## 🐛 Troubleshooting

### Port already in use
```bash
# Change port in vite.config.js or:
npm run dev -- --port 3000
```

### CSS not loading
```bash
# Rebuild Tailwind
rm -rf node_modules/.cache
npm run dev
```

### CSV not loading
- Check file path in component imports
- Verify CSV format matches expected structure
- Check browser console for errors

## 📖 Documentation

See `README.md` for comprehensive documentation including:
- Full feature list
- Component APIs
- Backend integration guide
- Data format specifications

## 🎯 Project Structure Overview

```
src/
├── components/        # Reusable UI components
├── pages/            # Main application pages
├── data/             # CSV data files
├── App.jsx           # Router configuration
├── main.jsx          # Application entry
└── index.css         # Global styles
```

## ✅ Verification Checklist

After setup, verify:
- [ ] Dev server starts without errors
- [ ] All 4 pages are accessible
- [ ] Commodity dropdown populates
- [ ] Charts render correctly
- [ ] Data table displays
- [ ] AI input accepts queries
- [ ] Simulation form works
- [ ] No console errors

## 💡 Tips for Success

1. **Keep the dev server running** - Hot reload makes development faster
2. **Use the React DevTools** - Install browser extension for debugging
3. **Check the console** - Errors and warnings appear here
4. **Test responsively** - Use browser DevTools to test mobile views
5. **Read the full README** - Comprehensive docs for advanced features

---

Need help? Check the full README.md or open an issue!
