# Design Guidelines for Bijender Singh Rawat Portfolio Website

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern professional portfolios and executive websites with emphasis on sophistication and readability. The design balances corporate professionalism with creative expression suitable for a poetry collection showcase.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Charcoal Gray: 210 8% 25% (main text, headers)
- Light Gray: 210 8% 96% (background)

**Secondary Colors:**
- Forest Green: 150 30% 35% (accents, buttons)
- Sage Green: 150 15% 55% (subtle accents)

**Accent Color:**
- Light Beige: 45 25% 90% (highlights, cards)

### B. Typography
- **Primary Font**: Neue Montreal (via Google Fonts CDN)
- **Hero Text**: 4xl-6xl, uppercase, bold weight
- **Headers**: 2xl-3xl, medium weight
- **Body Text**: base-lg, regular weight
- **Navigation**: base, medium weight

### C. Layout System
**Spacing Units**: Consistent use of Tailwind units 4, 8, 12, and 16
- Padding: p-8, p-12 for sections
- Margins: m-4, m-8 for components
- Gaps: gap-8, gap-12 for grids

### D. Component Library

**Navigation:**
- Clean horizontal navbar with BSR logo (left) and three navigation links (right)
- Sticky positioning with subtle shadow on scroll
- Mobile hamburger menu with slide-in animation

**Hero Section:**
- Full-viewport height with centered content
- Large uppercase text "BIJENDER SINGH RAWAT"
- Professional subtitle describing role at Orix Leasing
- Gradient overlay on background image

**Content Cards:**
- Light beige background with subtle shadows
- Rounded corners (rounded-lg)
- Consistent padding and spacing
- Image placeholders with aspect-ratio constraints

**Buttons:**
- Primary: Forest green background with white text
- Secondary: Outline style with forest green border
- When placed over images: Blurred background with outline variant

### E. Animations (GSAP + ScrollTrigger)
- **Page Load**: Staggered fade-in animations for navigation and hero content
- **Scroll Effects**: Smooth parallax on hero background, fade-in for content sections
- **Hover States**: Subtle scale transforms on cards and buttons
- **Page Transitions**: Smooth fade between routes

## Page Structure

### Home (About) Page
- Hero section with name and professional title
- About section with biography and career highlights
- Professional achievements section
- Call-to-action to poetry collection

### Poetry Collection Page
- Grid layout showcasing poetry works
- Filter/category system
- Individual poem preview cards
- Featured poetry section

### Contact Page
- Professional contact form
- Business information and credentials
- Social links and professional networks
- Location/office information

## Images Section

**Hero Image**: Large background image behind hero text - professional headshot or office environment with gradient overlay

**About Section**: 
- Professional portrait photo (300x400px aspect ratio)
- Office/workplace images (16:9 aspect ratio)

**Poetry Collection**:
- Abstract/artistic images for poetry cards (square 1:1 ratio)
- Book cover mockups if applicable

**Throughout Site**:
- Placeholder images for content sections (various ratios)
- Professional imagery maintaining consistent style and quality
- All images should complement the sophisticated color palette

## Responsive Considerations
- Mobile-first approach with breakpoints at sm, md, lg, xl
- Stack layouts vertically on mobile
- Adjust hero text size for smaller screens
- Collapse navigation to hamburger menu on mobile