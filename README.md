# NASA Space Biology Knowledge Engine

A comprehensive dashboard-style web application for exploring 600+ space bioscience studies with AI-powered insights, built for the NASA Space Biology hackathon.

## 🚀 Features

- **Intelligent Search**: Natural language queries to find relevant research
- **Knowledge Map**: Interactive visualization of research topic connections
- **Knowledge Gap Analysis**: AI-powered identification of research gaps and recommendations
- **Responsive Design**: NASA-inspired dark theme optimized for desktop and mobile
- **Paper Cards**: Detailed display of research papers with AI summaries and key findings

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: TailwindCSS with custom NASA color palette
- **Routing**: React Router DOM
- **Build Tool**: Vite for fast development and building

## 📂 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Navigation bar with routing
│   ├── SearchBar.jsx       # Search input component
│   ├── PaperCard.jsx       # Research paper display card
│   └── FiltersSidebar.jsx  # Research filters sidebar
├── pages/
│   ├── Home.jsx            # Landing page with search and navigation
│   ├── Explore.jsx         # Search results and paper browsing
│   ├── KnowledgeMap.jsx    # Interactive research topic visualization
│   ├── KnowledgeGap.jsx    # AI-powered gap analysis tool
│   └── About.jsx           # Project information and team
├── App.jsx                 # Main app with routing setup
└── main.jsx               # Entry point
```

## 🎨 Design System

### Color Palette
- **NASA Blue**: `#0B3D91` - Primary action buttons and accents
- **NASA Red**: `#FC3D21` - Secondary buttons and highlights  
- **Space Dark**: `#0A0E27` - Main background
- **NASA Gray**: `#2D3748` - Cards and secondary backgrounds

### Components
- **Cards**: Rounded corners, soft shadows, border accents
- **Buttons**: Primary (NASA Blue) and Secondary (NASA Red) variants
- **Typography**: Clean, modern font hierarchy
- **Layout**: Responsive grid system with mobile-first approach

## 🚦 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Navigate to project directory**
   ```bash
   cd "NASA proj test"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## 📋 Pages Overview

### 🏠 Home Page
- Project title and tagline
- Central search bar for natural language queries
- Three navigation cards: Explore by Topic, Knowledge Map, All Publications
- Statistics section showing research database size

### 🔍 Explore Page
- Search functionality with real-time filtering
- Research paper cards with:
  - Title, authors, year, journal
  - AI-generated summaries (placeholder)
  - Key findings as bullet points
  - Impact statements
- Sidebar filters for year range, journal, organism, and research type
- Pagination and "Load More" functionality

### 🗺️ Knowledge Map Page
- Interactive network visualization of research topics
- Two view modes: Network View and Topic Clusters
- Node-based visualization where:
  - Node size = number of papers
  - Node color = research domain
  - Lines = research connections
- Hover tooltips and click interactions
- Research gap identification section

### 💡 Knowledge Gap Page
- Topic selection interface (predefined + custom topics)
- AI analysis simulation with loading states
- Results showing:
  - Current research overview
  - Identified knowledge gaps
  - Recommended next experiments
  - Impact assessment and timeline
- Export and collaboration features

### ℹ️ About Page
- Problem statement and mission impact
- Solution features and technology stack
- Team member profiles
- Development timeline
- Call-to-action for user engagement

## 🎯 Dummy Data

The application includes realistic placeholder data for demonstration:

### Sample Research Papers
1. **Microgravity-Induced Changes in Bone Density** (2023)
2. **Plant Growth in Simulated Martian Conditions** (2022)  
3. **Radiation Exposure Effects on DNA Repair** (2024)

Each paper includes:
- Realistic titles and author names
- Journal information and citation counts
- AI-generated summaries (4-5 sentences)
- Key findings (3-4 bullet points)
- Impact statements for space missions

### Research Topics
- Bone Density in Microgravity
- Plant Growth Systems  
- Radiation Protection
- Psychological Health
- Muscle Atrophy Prevention
- And more...

## 🔮 Future Enhancements

- **Backend Integration**: Connect to real NASA research databases
- **Advanced AI**: Implement actual NLP models for paper analysis
- **Collaboration Tools**: Researcher profiles and collaboration matching
- **Data Visualization**: Enhanced charts and graphs with D3.js/Plotly
- **Mobile App**: React Native version for mobile access
- **API Development**: RESTful API for research data access

## 🏆 Hackathon Goals

This application addresses key challenges in space biology research:

1. **Information Discovery**: Making 600+ studies easily searchable
2. **Knowledge Integration**: Connecting research across disciplines  
3. **Gap Identification**: Finding missing research areas
4. **Mission Planning**: Supporting Mars mission preparation
5. **Collaboration**: Facilitating researcher connections

## 📄 License

This project is created for the NASA Space Biology hackathon and is intended for educational and research purposes.

## 👥 Team

Built with passion for space exploration and scientific discovery! 🚀

---

**Ready to explore the future of space biology research?** Start by running the development server and navigating to the home page!
