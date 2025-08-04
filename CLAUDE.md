# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

"Claude Code Master" is a comprehensive technical blog website focused on Claude Code tutorials and guides. It's designed as a modern, professional blog similar to popular Japanese tech platforms like Qiita, Zenn, and tech blogs. The site provides detailed explanations, practical examples, and step-by-step tutorials for Claude Code usage.

## Technology Stack

- **HTML5**: Semantic markup with Japanese language support (`lang="ja"`)
- **CSS3**: Modern styling with CSS custom properties (CSS variables), flexbox, and grid layouts
- **Vanilla JavaScript**: Interactive features including dark/light theme toggle, search functionality, and smooth scrolling
- **External Dependencies**: 
  - Google Fonts (Inter + Noto Sans JP for optimal Japanese text rendering)
  - Font Awesome 6.5.1 for icons
  - Prism.js for syntax highlighting in code blocks

## Project Structure

```
websitecl/
├── index.html                 # Homepage with article listings
├── articles/                  # Individual blog articles
│   ├── what-is-claude-code.html       # "What is Claude Code?" article
│   ├── installation-guide.html       # Installation guide article
│   └── [future articles]
├── css/
│   ├── style.css              # Main stylesheet with design system
│   └── article.css            # Article-specific styles
├── js/
│   └── main.js               # Interactive functionality
├── images/                   # Image assets (placeholder)
├── README.md                 # Project documentation
└── CLAUDE.md                 # This file
```

## Design System

### Color Scheme
- **Primary**: `#0366d6` (GitHub blue)
- **Primary Hover**: `#0256c7`
- **Secondary**: `#586069` (muted gray)
- **Text**: `#24292e` (dark gray)
- **Background**: `#ffffff` (light theme) / `#0d1117` (dark theme)
- **Secondary Background**: `#f6f8fa` / `#161b22`
- **Border**: `#e1e4e8` / `#30363d`

### Typography
- **Primary Font**: Inter (Latin) + Noto Sans JP (Japanese)
- **Code Font**: Fira Code, Monaco, Consolas (monospace)
- **Font Sizes**: Fluid typography with responsive scaling
- **Line Height**: 1.6 for body text, 1.2-1.3 for headings

### Layout
- **Max Content Width**: 1200px
- **Header Height**: 64px
- **Grid System**: CSS Grid for main layout, Flexbox for components
- **Responsive Breakpoints**: 768px (mobile), 1024px (tablet)

## Development Workflow

### Running the Project
1. Open `index.html` in a modern web browser
2. No build process required - all assets are loaded directly
3. For development, use a local server (e.g., `python -m http.server` or VS Code Live Server)

### Adding New Articles
1. Create new HTML file in `articles/` directory
2. Use existing articles as templates
3. Include proper meta tags for SEO
4. Update main navigation and article listings in `index.html`
5. Ensure proper linking between related articles

### Content Guidelines
- **Target Audience**: Japanese developers learning Claude Code
- **Writing Style**: Technical but approachable, with practical examples
- **Article Structure**: Table of contents, clear sections, code examples, troubleshooting
- **SEO**: Descriptive titles, meta descriptions, structured headings

## Interactive Features

### Dark/Light Theme Toggle
- Automatic system preference detection
- Manual toggle via header button
- Persistent user preference in localStorage
- Smooth transitions between themes

### Search Functionality
- Modal-based search interface
- Real-time search suggestions
- Keyboard navigation support (Escape to close)
- Mock search results (ready for API integration)

### Reading Experience
- Smooth scrolling for anchor links
- Reading progress indicator for articles
- Table of contents with jump links
- Responsive design for all devices

## Code Conventions

### HTML
- Semantic HTML5 elements
- ARIA labels for accessibility
- Japanese language setting
- Proper meta tags for SEO and social sharing

### CSS
- CSS custom properties for consistent theming
- BEM-like naming convention for components
- Mobile-first responsive design
- Modular CSS with separate files for different concerns

### JavaScript
- ES6+ modern syntax
- Class-based components for functionality
- Event delegation for performance
- Intersection Observer API for animations

## Common Development Tasks

### Adding New Article Categories
1. Update category grid in `index.html`
2. Add new category styling in CSS if needed
3. Update navigation menus across all pages
4. Consider adding filter functionality

### Modifying Theme Colors
1. Update CSS custom properties in `:root` and `[data-theme="dark"]`
2. Test both light and dark themes
3. Ensure sufficient contrast for accessibility
4. Update any hardcoded colors in JavaScript

### Enhancing Search Functionality
1. Replace mock search in `main.js` with real API calls
2. Implement search indexing for better results
3. Add search analytics and popular queries
4. Consider adding search filters and sorting

## Content Strategy

### Article Categories
- **入門編 (Beginner)**: Basic concepts and getting started
- **基本操作 (Basic Operations)**: Commands and fundamental usage
- **実践編 (Practical)**: Real-world project examples
- **応用編 (Advanced)**: Complex integrations and customizations
- **Tips & Tricks**: Quick tips and productivity hacks

### Planned Content
- Complete beginner to advanced learning path
- Platform-specific guides (Windows, Mac, Linux)
- Integration tutorials (Git, IDEs, CI/CD)
- Comparison articles with other AI tools
- Community contributions and case studies

## Performance & SEO

### Optimization
- Optimized web fonts loading with `font-display: swap`
- Lazy loading for images (when added)
- Minimal external dependencies
- Efficient CSS with modern layout techniques

### SEO Features
- Semantic HTML structure
- Meta descriptions and Open Graph tags
- Structured heading hierarchy
- Clean, descriptive URLs
- Fast loading times

This project serves as a foundation for building a comprehensive Claude Code learning resource in Japanese, with modern web development practices and user-friendly design.