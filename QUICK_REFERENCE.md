# 🚀 PortPlateAI - Quick Reference Card

## ⚡ Get Started in 3 Steps
```bash
cd portplateai
npm install
npm run dev
```
Open: `http://localhost:3000`

---

## 📂 Key Files to Know

### Configuration
- `package.json` - Dependencies
- `vite.config.js` - Dev server config
- `tailwind.config.js` - Styling config

### Core App
- `src/App.jsx` - Main app + routing
- `src/main.jsx` - Entry point
- `src/index.css` - Global styles

### Data
- `src/data/commodities.csv` - **YOUR DATA GOES HERE**

### Backend Integration
- `src/pages/AIInsights.jsx` - Line 15: AI API call
- `src/pages/Simulation.jsx` - Line 10: Simulation API call

---

## 🎯 Component Map

```
App.jsx
├── Navbar
├── Pages
│   ├── Dashboard
│   │   ├── CommodityDropdown
│   │   ├── SummaryCards
│   │   ├── CommodityCharts
│   │   └── CommodityTable
│   ├── AIInsights
│   │   └── AIInputBox
│   ├── Simulation
│   │   └── SimulationForm
│   └── About
└── Footer
```

---

## 🔧 Common Commands

```bash
# Development
npm run dev           # Start dev server
npm run build         # Build for production
npm run preview       # Preview production build

# Troubleshooting
rm -rf node_modules   # Clean install
npm install           # Reinstall
```

---

## 📊 Data Format

### CSV Columns (Must Match)
```
Commodity,Year,Planted Acres,Harvested Acres,Yield,Yield Unit,
Production,Production Unit,Utilized Production,Price,Price Unit,
Total Value (USD),U.S. Rank,CA Share of U.S. Receipts (%),
Export Value (USD),Export Change (%),CA Share of U.S. Exports (%),
Organic Harvested Acres,Organic Producer Count,Notes
```

### Sample Row
```csv
Dairy Products (Milk),2023,,,23400,lbs/cow,40500000000,lbs,,
18.50,per cwt,7830000000,1,18.5,1200000000,5.2,15.3,
125000,450,Leading dairy producer
```

---

## 🎨 Customization Quick Tips

### Change Colors
`tailwind.config.js` → `theme.extend.colors.primary`

### Add Commodity
`src/data/commodities.csv` → Add new row

### Add Metric Card
`src/components/SummaryCards.jsx` → Add to `cards` array

### Add Chart
`src/components/CommodityCharts.jsx` → Add Recharts component

### Add Page
1. Create in `src/pages/NewPage.jsx`
2. Import in `src/App.jsx`
3. Add `<Route>` 
4. Add nav link in `Navbar.jsx`

---

## 🔌 Backend Integration

### AI Insights API
**File:** `src/pages/AIInsights.jsx`  
**Function:** `handleAIQuery`

```javascript
// Replace this:
const mockResponse = generateMockResponse(...);

// With this:
const response = await axios.post('YOUR_API/query', {
  query: query,
  data: commodityData
});
```

### Simulation API
**File:** `src/pages/Simulation.jsx`  
**Function:** `runSimulation`

```javascript
// Replace this:
const baselineSpoilage = calculateSpoilage(...);

// With this:
const response = await axios.post('YOUR_API/simulate', formData);
```

### Environment Variables
Create `.env`:
```env
VITE_API_BASE_URL=http://localhost:5000
```

Use in code:
```javascript
const API_URL = import.meta.env.VITE_API_BASE_URL;
```

---

## 🐛 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| CSV not loading | Check path: `/src/data/commodities.csv` |
| Styles broken | Run `npm install`, restart server |
| Charts missing | Select commodity first |
| Port in use | Vite will prompt for new port |
| Build fails | Check Node.js version (16+) |

---

## 📦 What's Included

✅ 8 Components  
✅ 4 Pages  
✅ 3 Charts  
✅ 6 Metric Cards  
✅ Sample CSV with 8 commodities  
✅ Mock AI responses  
✅ Mock simulation logic  
✅ Full documentation  
✅ Responsive design  

---

## 🎯 Test Checklist

- [ ] Dashboard: Select commodity, view metrics
- [ ] AI Insights: Ask question, get response
- [ ] Simulation: Fill form, get results
- [ ] About: Read project info
- [ ] Navigation: Click all nav links
- [ ] Mobile: Test on phone
- [ ] Console: Check for errors

---

## 📚 Full Documentation

- `README.md` - Complete guide
- `SETUP.md` - Setup instructions
- `PROJECT_SUMMARY.md` - Detailed overview
- `QUICK_REFERENCE.md` - This file

---

## 💡 Pro Tips

1. **Start Simple**: Run as-is first, then customize
2. **Use Dev Tools**: Check browser console for errors
3. **Git Tracking**: Initialize git for version control
4. **Backup Data**: Keep original CSV safe
5. **Read Comments**: Code has helpful inline comments

---

## 🚀 Next Steps Priority

1. ✅ Install and run (`npm install && npm run dev`)
2. ✅ Test all pages
3. ✅ Review code structure
4. ✅ Add your CSV data
5. ⏳ Connect backend APIs
6. ⏳ Deploy to production

---

**Need more info?** Check the full README.md

**Ready to code?** Run `npm run dev` and start building!

🌾 **PortPlateAI** - Your agricultural analytics platform is ready to go!
