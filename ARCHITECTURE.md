# 🏗️ PortPlateAI Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                         Browser                             │
│  ┌───────────────────────────────────────────────────────┐ │
│  │              React Application (Port 3000)             │ │
│  │                                                         │ │
│  │  ┌─────────────────────────────────────────────────┐  │ │
│  │  │              App.jsx (Main Router)              │  │ │
│  │  │  ┌──────────────────────────────────────────┐   │  │ │
│  │  │  │     CSV Load (PapaParse)                 │   │  │ │
│  │  │  │     commodities.csv → commodityData[]    │   │  │ │
│  │  │  └──────────────────────────────────────────┘   │  │ │
│  │  │                                                   │  │ │
│  │  │  ┌──────────────────────────────────────────┐   │  │ │
│  │  │  │          React Router                    │   │  │ │
│  │  │  │                                          │   │  │ │
│  │  │  │  / → Dashboard                          │   │  │ │
│  │  │  │  /ai-insights → AI Insights             │   │  │ │
│  │  │  │  /simulation → Simulation               │   │  │ │
│  │  │  │  /about → About                         │   │  │ │
│  │  │  └──────────────────────────────────────────┘   │  │ │
│  │  └─────────────────────────────────────────────────┘  │ │
│  │                                                         │ │
│  │  ┌───────────────┐  ┌───────────────┐  ┌──────────┐  │ │
│  │  │   Navbar      │  │    Pages      │  │  Footer  │  │ │
│  │  │  Component    │  │  Components   │  │Component │  │ │
│  │  └───────────────┘  └───────────────┘  └──────────┘  │ │
│  └───────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                              ▼
                    ┌─────────────────┐
                    │   Backend APIs  │
                    │   (To be added) │
                    │                 │
                    │  • AI Query     │
                    │  • Simulation   │
                    └─────────────────┘
```

## Component Hierarchy

```
App.jsx
│
├─ Navbar.jsx
│
├─ <Routes>
│  │
│  ├─ Dashboard.jsx
│  │  ├─ CommodityDropdown.jsx
│  │  ├─ SummaryCards.jsx
│  │  ├─ CommodityCharts.jsx
│  │  └─ CommodityTable.jsx
│  │
│  ├─ AIInsights.jsx
│  │  └─ AIInputBox.jsx
│  │
│  ├─ Simulation.jsx
│  │  └─ SimulationForm.jsx
│  │
│  └─ About.jsx
│
└─ Footer.jsx
```

## Data Flow

```
1. Initial Load
┌──────────────────────────────────────────────────────┐
│ App.jsx useEffect()                                  │
│   └─> fetch('/src/data/commodities.csv')           │
│       └─> Papa.parse()                              │
│           └─> setCommodityData([...])              │
└──────────────────────────────────────────────────────┘

2. Dashboard Flow
┌──────────────────────────────────────────────────────┐
│ User selects commodity                               │
│   └─> setSelectedCommodity('Dairy Products')       │
│       └─> useMemo filters data                      │
│           └─> selectedData = {...}                  │
│               └─> Props to child components          │
│                   ├─> SummaryCards                   │
│                   ├─> CommodityCharts                │
│                   └─> CommodityTable                 │
└──────────────────────────────────────────────────────┘

3. AI Insights Flow
┌──────────────────────────────────────────────────────┐
│ User enters query                                    │
│   └─> handleAIQuery(query)                         │
│       └─> [MOCK] generateMockResponse()            │
│           └─> setResponse(result)                   │
│               └─> Display in UI                      │
│                   └─> Add to conversationHistory    │
└──────────────────────────────────────────────────────┘

4. Simulation Flow
┌──────────────────────────────────────────────────────┐
│ User fills form and submits                          │
│   └─> runSimulation(formData)                      │
│       └─> [MOCK] calculateSpoilage()               │
│           └─> [MOCK] calculateEconomicLoss()       │
│               └─> setResults({...})                 │
│                   └─> Display results cards          │
└──────────────────────────────────────────────────────┘
```

## State Management

```
App-Level State
┌─────────────────────────────────────────┐
│ commodityData: Array<Object>            │
│ loading: Boolean                        │
│ error: String | null                    │
└─────────────────────────────────────────┘
         │
         ▼ Passed as props
┌─────────────────────────────────────────┐
│ Dashboard                               │
│ ├─ selectedCommodity: String            │
│ ├─ selectedYear: String                 │
│ └─ selectedData: Object                 │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│ AIInsights                              │
│ ├─ response: String                     │
│ └─ conversationHistory: Array           │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│ Simulation                              │
│ └─ results: Object | null               │
└─────────────────────────────────────────┘
```

## File Dependencies

```
main.jsx
  └─> App.jsx
      ├─> React Router
      ├─> Papa Parse (CSV)
      │
      ├─> Navbar.jsx
      │   └─> React Router (Link, useLocation)
      │
      ├─> Dashboard.jsx
      │   ├─> CommodityDropdown.jsx
      │   ├─> SummaryCards.jsx
      │   ├─> CommodityCharts.jsx
      │   │   └─> Recharts
      │   └─> CommodityTable.jsx
      │
      ├─> AIInsights.jsx
      │   ├─> AIInputBox.jsx
      │   └─> [Axios for future backend]
      │
      ├─> Simulation.jsx
      │   ├─> SimulationForm.jsx
      │   └─> [Axios for future backend]
      │
      ├─> About.jsx
      │
      └─> Footer.jsx
```

## Technology Stack Layers

```
┌─────────────────────────────────────────┐
│         User Interface Layer            │
│  • TailwindCSS (Styling)                │
│  • Recharts (Visualizations)            │
│  • Custom React Components              │
└─────────────────────────────────────────┘
              ▼
┌─────────────────────────────────────────┐
│      Application Logic Layer            │
│  • React Hooks (State Management)       │
│  • Data Processing (useMemo)            │
│  • Event Handlers                       │
│  • Mock Business Logic                  │
└─────────────────────────────────────────┘
              ▼
┌─────────────────────────────────────────┐
│         Data Layer                      │
│  • PapaParse (CSV Parsing)              │
│  • commodityData State                  │
│  • Local Data Processing                │
└─────────────────────────────────────────┘
              ▼
┌─────────────────────────────────────────┐
│      Future Backend Layer               │
│  • Axios (HTTP Requests)                │
│  • LangGraph API (AI)                   │
│  • Simulation API                       │
└─────────────────────────────────────────┘
```

## Chart Data Processing

```
Dashboard Component
    │
    ├─> selectedData (Object)
    │
    ▼
CommodityCharts Component
    │
    ├─> Chart 1: Production vs Value
    │   └─> Transform: [{name, value, unit}]
    │
    ├─> Chart 2: Export Share
    │   └─> Calculate: Export / Total
    │       └─> [{name: 'Export', value}, {name: 'Domestic', value}]
    │
    └─> Chart 3: Organic vs Conventional
        └─> Calculate: Total - Organic
            └─> [{name: 'Organic', value}, {name: 'Conventional', value}]
```

## Routing Architecture

```
React Router (BrowserRouter)
    │
    ├─> / (default) → <Dashboard />
    ├─> /dashboard → <Dashboard />
    ├─> /ai-insights → <AIInsights />
    ├─> /simulation → <Simulation />
    └─> /about → <About />

Navigation
    │
    ├─> Navbar component (persistent)
    │   └─> useLocation() for active state
    │
    └─> Footer component (persistent)
```

## Build & Deploy Pipeline

```
Development
┌─────────────────────────────────────────┐
│ npm run dev                             │
│   └─> Vite dev server                  │
│       └─> Hot Module Replacement        │
│           └─> http://localhost:3000     │
└─────────────────────────────────────────┘

Production Build
┌─────────────────────────────────────────┐
│ npm run build                           │
│   └─> Vite builds                       │
│       └─> Optimizes & minifies          │
│           └─> Output to /dist           │
│               └─> Static files           │
└─────────────────────────────────────────┘

Preview
┌─────────────────────────────────────────┐
│ npm run preview                         │
│   └─> Serves /dist locally             │
│       └─> Test production build         │
└─────────────────────────────────────────┘
```

## Future Backend Integration Points

```
┌────────────────────────────────────────────────────────┐
│                   Frontend (React)                     │
│                                                        │
│  AIInsights.jsx                                        │
│    └─> handleAIQuery()                                │
│        └─> axios.post('/api/ai/query', {...})        │
│                                                        │
│  Simulation.jsx                                        │
│    └─> runSimulation()                                │
│        └─> axios.post('/api/simulate', {...})        │
└────────────────────────────────────────────────────────┘
                        ▼ HTTP
┌────────────────────────────────────────────────────────┐
│                  Backend (To be built)                 │
│                                                        │
│  POST /api/ai/query                                    │
│    └─> LangGraph Service                             │
│        └─> Claude/GPT API                             │
│                                                        │
│  POST /api/simulate                                    │
│    └─> Simulation Engine                             │
│        └─> Predictive Models                          │
└────────────────────────────────────────────────────────┘
```

## Security Considerations

```
Current Implementation (Client-side only)
✓ No sensitive data stored
✓ No authentication required
✓ Public agricultural data
✓ Mock calculations only

Future Backend Integration
□ Add API authentication
□ Implement rate limiting
□ Validate all inputs
□ Sanitize user queries
□ Use HTTPS
□ Environment variables for secrets
```

## Performance Optimization

```
Current Optimizations
✓ useMemo for expensive calculations
✓ Component-level code splitting via routes
✓ Efficient re-renders (proper state placement)
✓ Responsive/lazy chart rendering

Future Optimizations
□ React.lazy() for code splitting
□ Image optimization
□ Bundle size analysis
□ Service worker for offline
□ Data caching strategy
```

---

This architecture is designed to be:
- 🔧 **Modular**: Easy to modify individual components
- 📈 **Scalable**: Ready for backend integration
- 🎨 **Maintainable**: Clear separation of concerns
- 🚀 **Performant**: Optimized rendering and state management
