# Java Developer Portfolio

## Overview

This is a static portfolio website for a Java developer built with vanilla HTML, CSS, and JavaScript. The site showcases the developer's skills, projects, and contact information through a modern, responsive single-page application (SPA) design. It uses a contemporary tech stack focused on simplicity and performance: Tailwind CSS for styling, Font Awesome for icons, and Google Fonts for typography. The design incorporates Java-themed branding colors (orange, blue, and red) and smooth animations to create an engaging user experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- Pure HTML5, CSS3, and vanilla JavaScript (no frameworks)
- Tailwind CSS via CDN for utility-first styling
- Font Awesome 6.4.0 for iconography
- Google Fonts (Inter and Poppins) for typography

**Design Decisions:**
- **Single-Page Application (SPA):** All content is contained in a single HTML file with JavaScript-powered navigation and smooth scrolling between sections. This approach eliminates page reloads and provides a seamless user experience.
- **CDN-based Dependencies:** All third-party resources are loaded via CDN rather than being bundled locally, reducing build complexity and leveraging browser caching.
- **Responsive Design:** Mobile-first approach using Tailwind's responsive utilities and a custom mobile menu toggle system.

**Component Structure:**
- Fixed navigation bar with desktop/mobile variants
- Section-based content layout (Home, About, Skills, Projects, Contact)
- Mobile hamburger menu with toggle animation
- Smooth scroll navigation with offset compensation for fixed header

### Styling Architecture

**CSS Strategy:**
- **Utility-First with Tailwind:** Primary styling through Tailwind CSS classes configured with custom theme extensions
- **Custom CSS Layer:** Additional animations and complex effects in `styles.css` that aren't practical with utility classes
- **Custom Color Palette:** Java-themed colors defined in Tailwind config:
  - `java-orange`: #f89820
  - `java-blue`: #5382a1
  - `java-red`: #e76f00

**Animation System:**
- Custom gradient background animation (`gradientShift`) for subtle visual interest
- Fade-in-up animations with staggered delays for progressive content reveal
- CSS transitions for hover states and navigation interactions

### JavaScript Functionality

**Core Features:**
- Mobile menu toggle with icon state management (hamburger ↔ close)
- Smooth scroll behavior for anchor navigation with header offset calculation
- Event delegation for navigation links
- Auto-close mobile menu when navigation link is clicked

**Implementation Approach:**
- Pure vanilla JavaScript with no dependencies
- DOM manipulation using modern Web APIs
- Event-driven architecture for user interactions

### Visual Design System

**Typography:**
- **Inter:** Body text and general content (weights: 300-800)
- **Poppins:** Headings and brand elements (weights: 600-800)

**Layout Principles:**
- Fixed navigation with backdrop blur for modern glassmorphism effect
- Maximum content width of 7xl (1280px) for optimal readability
- Consistent spacing using Tailwind's spacing scale
- Gradient text effects for brand elements using `bg-clip-text`

## External Dependencies

### CDN Resources

**Tailwind CSS:**
- Source: https://cdn.tailwindcss.com
- Purpose: Utility-first CSS framework for rapid UI development
- Configuration: Custom theme with extended colors and fonts

**Font Awesome:**
- Version: 6.4.0
- Source: https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css
- Purpose: Icon library for navigation, social links, and UI elements

**Google Fonts:**
- Families: Inter (weights: 300, 400, 500, 600, 700, 800), Poppins (weights: 600, 700, 800)
- Source: https://fonts.googleapis.com/css2
- Purpose: Custom typography for brand consistency and readability

### Browser APIs

- **Scroll API:** `window.scrollTo()` with smooth behavior for navigation
- **DOM API:** Standard methods for element selection and manipulation
- **Event API:** Click event handling for interactive elements
- **classList API:** Class toggling for mobile menu state management

### No Backend or Database

This is a purely static frontend application with no server-side components, backend APIs, or database connections. All functionality is client-side, making it suitable for deployment on static hosting platforms (GitHub Pages, Netlify, Vercel, etc.).