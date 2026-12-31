# Algo Atelier - Project Notes

## Technical Decisions

### Stack Selection
- **Framework**: Next.js 15+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animation**: Framer Motion (primary), CSS transitions (micro-interactions)
- **Icons**: Lucide React
- **Package Manager**: npm

### Architecture Principles
- Separation of concerns: Algorithm logic, Execution events, Playback state, Visualization rendering, Lesson content
- Deterministic execution steps for reproducible playback
- Rewind must restore exact state
- Single playback timer prevention
- Local storage for progress persistence (initial version)

### Project Structure
```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Dashboard (Learning Home)
│   ├── playground/        # Algorithm Playground
│   ├── data-structures/   # Data Structures lessons
│   ├── challenges/        # Interactive challenges
│   ├── progress/          # Progress tracking
│   └── learn/             # Topic explorer
├── components/
│   ├── ui/                # Reusable UI components
│   ├── algorithms/        # Algorithm-specific components
│   └── layout/            # Layout components (Sidebar, TopNav, etc.)
├── lib/
│   ├── algorithms/        # Algorithm implementations
│   └── types/             # Shared TypeScript types
├── hooks/                 # Custom React hooks
└── styles/                # Global styles, design tokens
```

### Color Palette (Initial)
- Paper: `#F6F4EE` - Main background
- Ink: `#17202B` - Primary text
- Cobalt: `#315CE8` - Primary accent
- Tangerine: `#F48A48` - Secondary accent
- Mint: `#9DD9BE` - Tertiary accent
- Muted: `#647080` - Secondary text

### Typography
- **Display/Headings**: To be selected - distinctive, editorial
- **Body**: Highly readable, modern
- **Code**: Monospace, clear distinction

### Animation Principles
- Animation communicates algorithm state changes
- Every meaningful animation aids understanding
- Respect `prefers-reduced-motion`
- Prefer transform/opacity for performance

## Key Implementation Notes

### Algorithm Engine
- Each algorithm produces typed execution events
- Events: `compare`, `swap`, `mark_sorted`, `mark_visited`, `pivot`, `partition`, etc.
- Playback state: current step index, playing, speed, direction
- Visualization receives current step and renders accordingly

### State Management
- Playback state in React state (useReducer for complex state)
- Algorithm selection in URL/route
- Progress in localStorage

### Accessibility
- Keyboard navigation for all controls
- ARIA labels on playback controls
- Reduced motion support
- Color contrast compliance
- Screen reader friendly pseudocode

## Known Constraints
- No authentication in initial version
- No database - localStorage only
- No paid services
- Focus on one excellent experience before expanding catalog

## Next Steps
1. Verify project starts (npm run dev)
2. Create design system and reusable components
3. Build application shell
4. Implement Bubble Sort playground