#!/bin/bash

echo "🔍 PortPlateAI Installation Verification"
echo "========================================"
echo ""

# Check Node.js
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "✅ Node.js installed: $NODE_VERSION"
else
    echo "❌ Node.js not found. Please install Node.js v16 or higher."
    exit 1
fi

# Check npm
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo "✅ npm installed: $NPM_VERSION"
else
    echo "❌ npm not found."
    exit 1
fi

echo ""
echo "📁 Checking project structure..."

# Check essential files
FILES=("package.json" "vite.config.js" "tailwind.config.js" "src/App.jsx" "src/main.jsx" "src/data/commodities.csv")

for file in "${FILES[@]}"; do
    if [ -f "$file" ]; then
        echo "✅ $file"
    else
        echo "❌ Missing: $file"
    fi
done

echo ""
echo "📦 Checking components..."

COMPONENTS=("src/components/Navbar.jsx" "src/components/Footer.jsx" "src/components/CommodityDropdown.jsx" "src/components/SummaryCards.jsx" "src/components/CommodityCharts.jsx" "src/components/CommodityTable.jsx" "src/components/AIInputBox.jsx" "src/components/SimulationForm.jsx")

for component in "${COMPONENTS[@]}"; do
    if [ -f "$component" ]; then
        echo "✅ $(basename $component)"
    else
        echo "❌ Missing: $component"
    fi
done

echo ""
echo "📄 Checking pages..."

PAGES=("src/pages/Dashboard.jsx" "src/pages/AIInsights.jsx" "src/pages/Simulation.jsx" "src/pages/About.jsx")

for page in "${PAGES[@]}"; do
    if [ -f "$page" ]; then
        echo "✅ $(basename $page)"
    else
        echo "❌ Missing: $page"
    fi
done

echo ""
echo "🎉 Verification complete!"
echo ""
echo "Next steps:"
echo "1. Run: npm install"
echo "2. Run: npm run dev"
echo "3. Open: http://localhost:3000"
