# Development Guide

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Component Development

### Creating a New Component

1. Create file in `components/` or `components/ui/`
2. Use JSDoc comments for documentation
3. Follow existing component patterns
4. Export as default or named export

Example:
```javascript
/**
 * ComponentName - Brief description
 * @param {Object} props
 * @param {string} props.title - Title text
 */
export function ComponentName({ title, ...props }) {
  return <div>{title}</div>;
}
```

### Styling Guidelines

- Use Tailwind utility classes
- Leverage theme variables from globals.css
- Use `cn()` utility for conditional classes
- Follow mobile-first approach

### Animation Best Practices

- Use Framer Motion for complex animations
- Keep animations subtle and purposeful
- Use `transition-smooth` utility class for simple transitions
- Consider reduced motion preferences

## Data Management

### Mock Data Files

Located in `/data` directory:
- `strategies.js` - Trading strategies
- `blog.js` - Blog posts
- `education.js` - Learning roadmap
- `performance.js` - Trade examples

### Adding New Data

1. Update appropriate data file
2. Ensure all required fields are present
3. Generate unique IDs and slugs
4. Test in relevant pages

## Page Development

### Creating a New Page

1. Create folder in `app/` directory
2. Add `page.jsx` file
3. Use 'use client' directive if using hooks
4. Follow existing page structure

### SEO Optimization

- Add appropriate metadata in layout or page
- Use semantic HTML elements
- Include proper heading hierarchy
- Add alt text to images

## Theme Customization

### Colors

Edit `app/globals.css`:
```css
:root {
  --primary: 240 5.9% 10%;
  /* Add your colors */
}

.dark {
  --primary: 0 0% 98%;
  /* Dark theme colors */
}
```

### Typography

Using Inter font by default. To change:
1. Update `app/layout.jsx`
2. Import new Google Font
3. Apply to body or specific elements

## Performance Optimization

- Use Next.js Image component for images
- Implement lazy loading for heavy components
- Use dynamic imports for code splitting
- Minimize client-side JavaScript

## Accessibility Checklist

- [ ] Keyboard navigation works
- [ ] ARIA labels on interactive elements
- [ ] Sufficient color contrast
- [ ] Focus indicators visible
- [ ] Screen reader friendly
- [ ] Semantic HTML structure

## Common Tasks

### Adding a New Strategy

1. Edit `data/strategies.js`
2. Add strategy object with all fields
3. Strategy detail page auto-generates at `/strategies/[slug]`

### Adding a Blog Post

1. Edit `data/blog.js`
2. Add post object
3. Post detail page auto-generates at `/blog/[slug]`

### Modifying Navigation

Edit `components/navbar.jsx`:
```javascript
const navLinks = [
  { href: '/new-page', label: 'New Page' },
  // Add new links
];
```

### Updating Footer Links

Edit `components/footer.jsx`:
```javascript
const footerLinks = {
  NewSection: [
    { label: 'Link', href: '/link' },
  ],
};
```

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

### Other Platforms

1. Build: `npm run build`
2. Start: `npm start`
3. Ensure Node.js 18+ on server

## Troubleshooting

### Module not found errors
- Check import paths use `@/` prefix
- Ensure `jsconfig.json` is present
- Restart dev server

### Styling not applying
- Check Tailwind config includes all paths
- Verify class names are correct
- Clear `.next` folder and rebuild

### Theme not switching
- Ensure `ThemeProvider` wraps app
- Check `suppressHydrationWarning` on html tag
- Verify next-themes is installed

## Code Standards

### JavaScript
- Use arrow functions for components
- Destructure props in parameters
- Use const/let, never var
- Add JSDoc comments

### Component Organization
- One component per file
- Group related components in folders
- Export from index files when needed

### Naming Conventions
- Components: PascalCase
- Files: kebab-case.jsx
- Utilities: camelCase
- Constants: UPPER_SNAKE_CASE

## Git Workflow

```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes and commit
git add .
git commit -m "Add new feature"

# Push to remote
git push origin feature/new-feature

# Create pull request
```

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev/)

## Support

For issues or questions:
1. Check documentation
2. Review existing code examples
3. Search for similar issues
4. Create detailed issue report

---

Happy coding! 🚀
