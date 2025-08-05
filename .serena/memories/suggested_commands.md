# Suggested Commands

## Development Commands

### Running the Project
```bash
# Option 1: Open directly in browser
start index.html    # Windows
open index.html     # macOS
xdg-open index.html # Linux

# Option 2: Local development server (recommended)
python -m http.server 8000        # Python 3
python -m SimpleHTTPServer 8000   # Python 2
# Then open http://localhost:8000

# Option 3: VS Code Live Server extension
# Right-click index.html > "Open with Live Server"
```

### File Operations
```bash
# Windows Commands (since project is on Windows)
dir                    # List files (equivalent to 'ls')
type filename.txt      # View file contents (equivalent to 'cat')
cd directory_name      # Change directory
md new_folder         # Create directory (equivalent to 'mkdir')
copy source dest      # Copy files
move source dest      # Move files
del filename          # Delete files

# Git Commands
git status            # Check repository status
git add .             # Add all changes
git commit -m "message"  # Commit changes
git push              # Push to remote
```

### Content Management
```bash
# Add new article
# 1. Create new HTML file in articles/ directory
# 2. Use existing articles as templates
# 3. Update index.html with new article link
# 4. Test all links and navigation

# Update styling
# Edit css/style.css for global changes
# Edit css/article.css for article-specific styles
```

## Testing and Validation
```bash
# Manual testing checklist:
# 1. Open index.html in multiple browsers
# 2. Test responsive design at different screen sizes
# 3. Verify dark/light theme toggle works
# 4. Test search functionality
# 5. Check all article links
# 6. Validate HTML and CSS if needed
```

## No Build Process
- No npm commands needed
- No compilation or bundling
- No dependency installation
- Direct file editing and browser refresh