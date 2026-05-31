# Contributing to WebMind

Thank you for your interest in contributing to WebMind! We welcome contributions of all kinds, from bug reports and feature requests to code improvements and documentation enhancements.

## Code of Conduct

We are committed to providing a welcoming and inclusive environment for all contributors. Please be respectful and constructive in all interactions.

## Getting Started

### 1. Fork and Clone
```bash
git clone https://github.com/YOUR_USERNAME/webmind.git
cd webmind
```

### 2. Create a Feature Branch
```bash
git checkout -b feature/your-feature-name
```

### 3. Install Dependencies
```bash
pnpm install
```

### 4. Start Development Server
```bash
pnpm dev
```

## Development Guidelines

### Code Style
- Use **TypeScript** for all new code
- Follow the existing code structure and naming conventions
- Use **Prettier** for formatting: `pnpm format`
- Run **TypeScript** checks: `pnpm check`

### Component Development
- Use **React 19** functional components with hooks
- Leverage **shadcn/ui** components for consistency
- Use **Tailwind CSS 4** for styling
- Keep components focused and reusable
- Add JSDoc comments for complex logic

### Testing
- Write **Vitest** tests for new features
- Run tests before committing: `pnpm test`
- Aim for >80% code coverage on critical paths
- Test both happy paths and error scenarios

### Database Changes
- Update `drizzle/schema.ts` first
- Generate migration: `pnpm drizzle-kit generate`
- Review generated SQL before applying
- Apply via `webdev_execute_sql` tool
- Update `server/db.ts` with new query helpers

### Translations
- Add all new UI strings to `client/src/i18n/translations.ts`
- Include both PT-BR and EN translations
- Use dot-notation keys (e.g., `section.subsection.key`)
- Test both languages before submitting

### Agent Development
- Follow the agent interface in `server/agents/types.ts`
- Implement `run()` method with proper error handling
- Return structured JSON responses
- Add progress tracking via `onProgress` callback
- Update `server/agents/orchestrator.ts` to include new agent

## Commit Guidelines

Use clear, descriptive commit messages:
```
feat: Add new agent for accessibility analysis
fix: Resolve language switcher not persisting selection
docs: Update README with new API endpoints
style: Format code with Prettier
test: Add tests for share token generation
```

## Pull Request Process

1. **Ensure all tests pass**: `pnpm test`
2. **Check TypeScript**: `pnpm check`
3. **Format code**: `pnpm format`
4. **Write a clear PR description** explaining:
   - What problem does this solve?
   - What changes were made?
   - How can reviewers test this?
5. **Link related issues** (if applicable)
6. **Request review** from maintainers
7. **Address feedback** promptly

## Reporting Issues

### Bug Reports
Include:
- Clear description of the issue
- Steps to reproduce
- Expected vs. actual behavior
- Browser/environment details
- Screenshots or error logs (if applicable)

### Feature Requests
Include:
- Clear description of the feature
- Use case and motivation
- Proposed implementation (optional)
- Examples or mockups (if applicable)

## Documentation

- Update README.md for major changes
- Add JSDoc comments for functions and components
- Keep API documentation in sync with code
- Add examples for complex features

## Performance Considerations

- Minimize bundle size impact
- Optimize React renders (avoid unnecessary re-renders)
- Use lazy loading for heavy components
- Profile before and after changes
- Consider mobile performance

## Accessibility

- Follow WCAG 2.1 AA standards
- Test with screen readers
- Ensure keyboard navigation works
- Maintain proper color contrast
- Use semantic HTML

## Security

- Never commit secrets or credentials
- Sanitize user inputs
- Follow OWASP guidelines
- Report security issues privately to maintainers
- Review dependencies for vulnerabilities

## Questions?

- Check existing issues and discussions
- Review the README and documentation
- Ask in GitHub Discussions
- Contact the maintainers

## Thank You!

Your contributions make WebMind better. We appreciate your time and effort!

---

**Happy coding! 🚀**
