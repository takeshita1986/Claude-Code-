# Code Style and Conventions

## HTML Conventions
- Semantic HTML5 elements consistently used
- ARIA labels for accessibility
- Japanese language setting (`lang="ja"`)
- Proper meta tags for SEO and social sharing
- Clean, indented structure with meaningful class names

## CSS Conventions
- **CSS Custom Properties**: Extensive use of CSS variables for theming
- **Naming**: BEM-like naming convention for components
- **Architecture**: Modular CSS with separate files (style.css, article.css)
- **Responsive Design**: Mobile-first approach
- **Dark/Light Theme**: Complete theme system using data attributes

## JavaScript Conventions
- **ES6+ Syntax**: Modern JavaScript features
- **Class-based Components**: Organized functionality in classes
- **Event Delegation**: Performance-optimized event handling
- **Modern APIs**: Intersection Observer, localStorage, matchMedia
- **No Dependencies**: Pure vanilla JavaScript

## File Organization
```
css/
├── style.css       # Main stylesheet with design system
└── article.css     # Article-specific styles

js/
└── main.js         # All interactive functionality

articles/
└── *.html          # Individual blog articles
```

## Design System
- **Colors**: CSS custom properties with light/dark theme support
- **Typography**: Fluid typography with Inter + Noto Sans JP
- **Spacing**: Consistent spacing using CSS variables
- **Components**: Reusable component classes