# Project Structure

## Directory Layout
```
websitecl/
├── index.html                 # Homepage with article listings
├── articles/                  # Individual blog articles
│   ├── what-is-claude-code.html
│   ├── installation-guide.html
│   ├── prompt-writing-basics.html
│   ├── prompt-writing-practical.html
│   ├── prompt-writing-advanced.html
│   ├── git-workflow-automation.html
│   └── [more articles...]
├── css/
│   ├── style.css              # Main stylesheet with design system
│   └── article.css            # Article-specific styles
├── js/
│   └── main.js               # Interactive functionality
├── images/                   # Image assets (placeholder directory)
├── README.md                 # Basic project documentation
└── CLAUDE.md                 # Comprehensive project instructions
```

## Key Files
- **index.html**: Main homepage with featured articles and navigation
- **CLAUDE.md**: Detailed project documentation and instructions
- **css/style.css**: Complete design system with CSS variables and theming
- **js/main.js**: All interactive features (theme toggle, search, smooth scrolling)

## Article Structure
- Each article is a complete HTML page
- Consistent header/footer structure
- Table of contents and reading progress
- SEO-optimized meta tags
- Proper internal linking

## Asset Management  
- External fonts and icons loaded via CDN
- No local asset pipeline or optimization
- Images directory available for future use