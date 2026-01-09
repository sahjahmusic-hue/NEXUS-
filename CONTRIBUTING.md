# Contributing to AI App Builder

Thank you for your interest in contributing to AI App Builder! This document provides guidelines for contributing to the project.

## Code of Conduct

By participating in this project, you agree to maintain a respectful and inclusive environment for all contributors.

## How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:

- A clear, descriptive title
- Steps to reproduce the issue
- Expected behavior
- Actual behavior
- Screenshots (if applicable)
- Device/OS information
- App version

### Suggesting Enhancements

Enhancement suggestions are welcome! Please create an issue with:

- A clear description of the enhancement
- Use cases and benefits
- Potential implementation approach (optional)
- Mockups or examples (if applicable)

### Pull Requests

1. **Fork the repository** and create your branch from `main`
2. **Make your changes** following our coding standards
3. **Test your changes** thoroughly
4. **Update documentation** as needed
5. **Submit a pull request** with a clear description

#### Pull Request Guidelines

- Keep changes focused and atomic
- Write clear, descriptive commit messages
- Include tests for new features
- Update documentation for API changes
- Follow the existing code style
- Ensure all tests pass

## Development Setup

1. Fork and clone the repository:
```bash
git clone https://github.com/yourusername/ai-app-builder.git
cd ai-app-builder
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Run on Android:
```bash
npm run android
```

## Coding Standards

### JavaScript/React Native

- Use ES6+ features
- Use functional components with hooks
- Follow React Native best practices
- Use meaningful variable and function names
- Add comments for complex logic
- Keep components small and focused

### File Structure

```
src/
├── screens/      # Screen components
├── components/   # Reusable UI components
├── models/       # AI model logic
├── utils/        # Utility functions
└── context/      # React context
```

### Naming Conventions

- Components: PascalCase (e.g., `FlowNode.js`)
- Utilities: camelCase (e.g., `storage.js`)
- Constants: UPPER_SNAKE_CASE
- CSS-in-JS styles: camelCase

### Code Style

- Use 2 spaces for indentation
- Use single quotes for strings
- Add semicolons at end of statements
- Use trailing commas in objects/arrays
- Maximum line length: 100 characters

### Component Structure

```javascript
import React from 'react';
import { View, StyleSheet } from 'react-native';

const MyComponent = ({ prop1, prop2 }) => {
  // Hooks
  const [state, setState] = useState(null);

  // Effects
  useEffect(() => {
    // Effect logic
  }, []);

  // Event handlers
  const handleEvent = () => {
    // Handler logic
  };

  // Render
  return (
    <View style={styles.container}>
      {/* Component JSX */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default MyComponent;
```

## Testing

- Write unit tests for utilities
- Test components with React Testing Library
- Test on multiple Android versions
- Test on different screen sizes
- Test offline functionality

## Commit Messages

Follow the conventional commits format:

```
type(scope): subject

body

footer
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

Examples:
```
feat(builder): add undo/redo functionality
fix(chat): resolve message ordering issue
docs(readme): update installation instructions
```

## Project Areas

### High Priority

- TensorFlow Lite integration
- Performance optimization
- UI/UX improvements
- Bug fixes

### Medium Priority

- New node types
- Additional AI models
- Export functionality
- Analytics

### Future Enhancements

- Cloud sync
- Multi-language support
- Voice support
- Advanced customization

## Getting Help

- Check existing issues and pull requests
- Read the documentation
- Ask questions in issues (use "question" label)
- Join community discussions

## Review Process

1. Maintainers review all pull requests
2. Feedback provided within 7 days
3. Changes may be requested
4. Once approved, PR will be merged

## Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- Project documentation

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Questions?

Feel free to open an issue with the "question" label if you have any questions about contributing.

Thank you for contributing to AI App Builder!
