# 🏎️ F1 Car Anatomy - Interactive Formula 1 Car Explorer

A modern, interactive web application that educates users about Formula 1 car components. Built with Next.js 14, TypeScript, and Tailwind CSS, featuring a sleek automotive-inspired design and engaging educational content.

![F1 Car Anatomy](https://img.shields.io/badge/F1-Car%20Anatomy-red?style=for-the-badge&logo=formula1)

## ✨ Features

### 🚗 Interactive Visualization
- **Detailed F1 Car SVG**: Hand-crafted inline SVG with 18+ interactive components
- **Clickable Hotspots**: Each car part has stable IDs and interactive feedback
- **Hover Effects**: Real-time tooltips showing component information
- **Visual Feedback**: Smooth animations and highlighting on interaction

### 📚 Educational Content
- **Comprehensive Data**: Detailed information for all major F1 components
- **Technical Specifications**: Weight, materials, dimensions, and operating parameters
- **FIA Regulations**: Current regulatory requirements for each component
- **Fun Facts**: Interesting trivia about each car part

### 🔍 Search & Filter System
- **Smart Search**: Find components by name, function, or keywords
- **Category Filtering**: Browse parts by Aerodynamics, Engine, Chassis, Safety, Electronics, and Tires
- **Real-time Results**: Instant filtering and highlighting
- **Multi-criteria Support**: Combine search terms with category filters

### 🧠 Interactive Quiz Mode
- **Knowledge Testing**: 10-question quizzes with randomized parts
- **Performance Tracking**: Score tracking with localStorage persistence
- **Statistics Dashboard**: Accuracy, best streak, and game history
- **Gamification**: Timer, streak counter, and achievement system

### 🎨 Modern UI/UX
- **F1-Inspired Design**: Racing red, carbon black, and metallic accent colors
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Framer Motion powered transitions and interactions
- **Dark Theme**: Automotive-inspired dark color scheme

## 🏗️ Technical Architecture

### Frontend Stack
- **Next.js 14** with App Router and TypeScript
- **Tailwind CSS** for utility-first styling
- **Framer Motion** for smooth animations
- **Lucide React** for consistent iconography

### Key Components
- `CarVisualization`: Main interactive SVG car component
- `PartDetailModal`: Comprehensive part information display
- `SearchAndFilter`: Advanced search and filtering system
- `QuizMode`: Interactive quiz with scoring and persistence

### Data Management
- **TypeScript Interfaces**: Strongly typed component data structure
- **localStorage**: Quiz statistics and progress persistence
- **Category-based Organization**: Logical grouping of car components

## 🚀 Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation Steps

1. **Navigate to Project Directory**
   ```bash
   cd f1-car-anatomy
   ```

2. **Install Dependencies**
   ```bash
   npm install
   # Dependencies include: framer-motion, lucide-react
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Open Browser**
   Navigate to `http://localhost:3000` (or the port shown in terminal)

## 🎮 How to Use

### Exploration Mode
1. **Interactive Car View**: Hover over any component to see basic information
2. **Detailed Information**: Click on components for comprehensive details including:
   - Technical specifications
   - Primary functions
   - FIA regulations
   - Key features
   - Fun facts

3. **Search & Filter**: 
   - Use the search bar to find specific parts
   - Filter by categories (Aerodynamics, Engine, Chassis, Safety, Electronics, Tires)
   - Clear filters to return to full view

### Quiz Mode
1. **Start Quiz**: Click "Enter Quiz Mode" then "Start Quiz"
2. **Answer Questions**: Click on the highlighted component when prompted
3. **Track Progress**: Monitor your score, streak, and time
4. **View Statistics**: Check your performance history and accuracy
5. **Reset Stats**: Clear statistics if desired

## 🏎️ F1 Components Included

### Aerodynamics (6 components)
- **Front Wing**: Multi-element downforce generator
- **Rear Wing**: DRS-equipped main downforce provider
- **Sidepods**: Cooling and airflow management
- **Floor/Underbody**: Ground effect aerodynamics
- **DRS System**: Drag reduction for overtaking

### Engine (3 components)
- **Power Unit**: 1.6L V6 turbo hybrid system
- **Fuel System**: High-pressure delivery and storage
- **Exhaust**: Heat management and emissions control

### Chassis (3 components)
- **Monocoque**: Carbon fiber survival cell
- **Suspension**: Multi-link geometry system
- **Brakes**: Carbon-carbon disc system

### Safety (2 components)
- **Cockpit**: Driver protection and controls
- **Nose Cone**: Impact absorption structure

### Electronics (2 components)
- **ECU**: McLaren standardized control unit
- **Steering Wheel**: Multi-function control interface

### Tires (2 components)
- **Front Wheels**: Lightweight forged aluminum
- **Rear Wheels**: High-torque delivery system

## 🧪 Testing Features

### Interactive Elements
- ✅ Hover effects on all car components
- ✅ Click interactions opening detail modals
- ✅ Modal navigation and closing
- ✅ Search functionality with real-time results
- ✅ Category filtering with visual feedback

### Quiz Functionality
- ✅ Random part selection
- ✅ Correct/incorrect answer feedback
- ✅ Score and streak tracking
- ✅ Timer functionality
- ✅ Statistics persistence in localStorage
- ✅ Statistics reset capability

### Responsive Design
- ✅ Desktop optimization (1920px+)
- ✅ Tablet compatibility (768px-1024px)
- ✅ Mobile responsiveness (320px-768px)
- ✅ Cross-browser compatibility

## 🏗️ Production Build

```bash
# Build for production
npm run build

# Start production server
npm run start

# Check for linting issues
npm run lint
```

## 📁 Project Structure

```
f1-car-anatomy/
├── src/
│   ├── app/
│   │   ├── globals.css          # Global styles and F1 theme
│   │   ├── layout.tsx           # Root layout
│   │   └── page.tsx             # Main application component
│   ├── components/
│   │   ├── CarVisualization.tsx # Interactive car SVG wrapper
│   │   ├── F1CarSVG.tsx        # Detailed F1 car SVG component
│   │   ├── PartDetailModal.tsx  # Component information modal
│   │   ├── QuizMode.tsx         # Quiz system with scoring
│   │   └── SearchAndFilter.tsx  # Search and category filtering
│   └── data/
│       └── f1CarParts.ts        # Comprehensive F1 parts database
├── public/                      # Static assets
├── tailwind.config.js          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
└── package.json                # Dependencies and scripts
```

## 🎨 Customization

### Adding New Components
1. Add new part data to `src/data/f1CarParts.ts`
2. Update the SVG in `src/components/F1CarSVG.tsx`
3. Add appropriate group with stable ID
4. Test interactive functionality

### Styling Modifications
- Global styles: `src/app/globals.css`
- Component-specific: Tailwind classes in respective components
- F1 color scheme: CSS variables in globals.css

## 🔧 Troubleshooting

### Common Issues

1. **Port Already in Use**
   - Next.js will automatically find an available port
   - Check terminal output for the correct URL

2. **Build Errors**
   - Ensure all dependencies are installed: `npm install`
   - Check TypeScript types: `npm run type-check`

3. **Quiz Statistics Not Persisting**
   - Ensure localStorage is enabled in browser
   - Check browser developer tools for localStorage entries

## 🏁 Performance Optimizations

- **SVG Optimization**: Inline SVG for faster loading
- **Component Lazy Loading**: Conditional rendering based on user interaction
- **State Management**: Efficient useState and useEffect usage
- **Animation Performance**: Framer Motion with optimized transitions

## 📖 Educational Value

This application serves as both an educational tool and technical demonstration:

- **F1 Knowledge**: Learn about cutting-edge automotive technology
- **Interactive Learning**: Engage with complex engineering concepts
- **Technical Skills**: Modern React patterns and TypeScript usage
- **UX Design**: Gamification and progressive disclosure principles

## 🏆 Credits

- **Technical Implementation**: Next.js 14, TypeScript, Tailwind CSS
- **F1 Data**: Based on publicly available technical specifications
- **Design Inspiration**: Formula 1's visual identity and racing aesthetics
- **Educational Purpose**: Motorsport engineering education

---

**🏁 Ready to explore the incredible world of Formula 1 engineering? Start the application and dive into the anatomy of the world's fastest racing cars!**