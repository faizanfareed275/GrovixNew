# Design Guidelines: Futuristic Skill-Building Platform

## Design Approach
**Cyberpunk-Inspired System** - Drawing from futuristic gaming interfaces and neon-lit digital experiences, combining glassmorphism with vibrant neon accents.

## Core Design Principles
1. **Digital Energy**: Every interaction should feel electric and rewarding
2. **Progressive Disclosure**: Complex features revealed through smooth transitions
3. **Gamified Feedback**: Visual celebrations for achievements and milestones
4. **Immersive Depth**: Layered glassmorphic surfaces creating spatial hierarchy

## Color System
- **Primary**: Electric Blue (#00D9FF, #0080FF range)
- **Secondary**: Neon Purple (#9D00FF, #C77DFF range)
- **Accent**: Cyber Green (#00FF88, #39FF14 range)
- **Base**: Jet Black (#0A0A0F, #1A1A24 range)
- **Glass Surfaces**: rgba(255,255,255,0.05) to rgba(255,255,255,0.15) with backdrop-blur
- **Glows**: Use color-matched box-shadows with blur radius 15-40px

## Typography
- **Display Font**: Bold, geometric sans-serif (Orbitron, Rajdhani, or Exo 2 from Google Fonts)
- **Body Font**: Clean, readable sans-serif (Inter or Space Grotesk)
- **Hierarchy**: 
  - Hero Headlines: 3.5rem-5rem, bold, letter-spacing tight
  - Section Headers: 2rem-3rem, semi-bold
  - Card Titles: 1.25rem-1.5rem, medium
  - Body: 1rem, regular, line-height 1.6

## Layout System
**Spacing Scale**: Tailwind units 2, 4, 6, 8, 12, 16, 24 (p-2, p-4, gap-6, etc.)

### Container Strategy
- Full-width glassmorphic containers with max-w-7xl inner content
- Consistent padding: px-6 md:px-12 lg:px-16
- Section spacing: py-12 md:py-20 lg:py-32

## Component Library

### Navigation
- **Desktop**: Fixed glassmorphic header with blur backdrop, logo left, nav center, profile/notifications right
- **Tablet**: Collapsible hamburger menu sliding from left
- **Mobile**: Bottom tab bar (5 icons max) with active state glow

### Cards & Containers
- Glassmorphic background with 1px neon border
- Border-radius: 12px for cards, 16px for major containers
- Hover state: Lift (translateY -4px) + intensified glow
- Shadow: Multi-layer glows using primary/secondary colors

### Buttons
- Primary: Solid neon gradient with glow, white text
- Secondary: Glass with colored border, hover fills with gradient
- Ghost: Transparent with border, hover glows
- Disabled: 40% opacity, no glow
- Padding: px-6 py-3 for standard, px-8 py-4 for large CTAs

### Forms
- Glass input fields with neon bottom border
- Focus state: Border glows and widens
- Labels: Small caps, neon accent color
- Validation: Cyber green for success, neon red for errors

### Progress & Stats
- Animated progress bars with gradient fills
- XP counters with number tick-up animations
- Circular progress rings for streaks/levels
- Particle burst effects on milestone achievements

### Modals & Overlays
- Full-screen dark overlay (rgba(0,0,0,0.8))
- Centered glassmorphic modal with glowing border
- Slide-up animation on mobile, scale-in on desktop

## Page-Specific Layouts

### Landing Page
- **Hero**: Full-viewport video background with gradient overlay, centered headline + CTA, floating glassmorphic elements
- **Features Grid**: 3-column on desktop, 2 on tablet, 1 on mobile with icon-title-description cards
- **Stats Section**: 4-column animated counter showcase
- **CTA Section**: Large glassmorphic panel with dual CTAs

### Challenge Pages
- **Listing**: Masonry grid of challenge cards with difficulty badges, XP rewards prominent
- **Detail**: Split layout - left: challenge info, right: sticky submission panel
- Difficulty indicators using color-coded neon badges

### Internship Dashboard
- Task checklist with animated completion checkmarks
- Progress ring showing overall completion
- File upload zones with drag-drop visual feedback
- Certificate preview on 80% completion

### Community Feed
- Pinterest-style masonry for multi-image posts
- Infinite scroll with loading shimmer
- Post cards: author info top, content middle, engagement bottom
- Image galleries: First image large, thumbnails grid below

### Profile Dashboard
- Hero banner with avatar overlay
- Stats grid: XP, Level, Streak, Rating as glowing metric cards
- Tabbed content: Challenges, Internships, Activity
- Achievement badges displayed as glowing collectibles

### Leaderboard
- Top 3 podium display with animated ranks
- Table view for ranks 4+ with alternating glass rows
- Filter tabs: XP, Level, Streak, Rating
- User's rank always visible (sticky or highlighted)

### Messaging Interface
- Split view: Conversations list left (30%), chat right (70%)
- Message bubbles: Sent (gradient), Received (glass)
- Typing indicator: Pulsing dots with neon glow
- Unread badges: Glowing number indicators

## Animations & Interactions
- **Page Transitions**: 300ms ease-out fade + slight scale
- **XP Bursts**: Particle explosion with +XP floating numbers
- **Streak Flames**: Animated fire particles on streak icons
- **Confetti**: Full-screen celebration on achievements
- **Hover States**: 200ms all transforms, glow intensification
- **Loading**: Neon pulse or particle stream effects
- **Scroll Reveals**: Stagger fade-in for card grids

## Responsive Breakpoints
- Mobile: <640px - Stack all, bottom nav, full-width cards
- Tablet: 640px-1024px - 2-column grids, collapsible sidebar
- Desktop: >1024px - Multi-column, fixed side panels, full animations

## Accessibility
- All interactive elements: 44px minimum touch target
- Focus states: Thick neon outline (3px)
- ARIA labels on all icon buttons
- Keyboard navigation with visible focus rings
- Color contrast: Maintain 4.5:1 minimum on text

## Images
- **Hero Section**: Full-width cyberpunk cityscape or digital particle field background (video or static)
- **Challenge Cards**: Thumbnail images showing challenge theme/topic
- **User Avatars**: Circular with neon ring borders
- **Community Posts**: Multi-image grid support (2-4 images per post)
- **Organization Pages**: Company logo + banner image

## Dark/Light Mode Toggle
- CSS variables for all colors
- Smooth 300ms transition on theme switch
- Light mode: Softer neon intensity, lighter glass backgrounds
- Dark mode: Full neon intensity, deep blacks