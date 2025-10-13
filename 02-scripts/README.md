# 02-scripts

This directory contains templates and guidelines for script projects within the LightSpeedWP ecosystem.

## Purpose

Script projects include automation tools, build scripts, deployment utilities, and development helpers that support LightSpeedWP development workflows.

## What's Included

This template provides:

- Shell script templates with proper error handling
- Node.js script templates for automation
- PHP script templates for WordPress tasks
- Build and deployment script examples
- Testing and validation script templates

## Project Types

This template is suitable for:

- **Build Scripts**: Webpack, Gulp, custom build processes
- **Deployment Scripts**: CI/CD automation, server deployment
- **Development Tools**: Code generation, environment setup
- **Utility Scripts**: Data migration, cleanup, maintenance
- **Testing Scripts**: Test automation, quality assurance

## Getting Started

1. **Choose Script Type**: Determine the appropriate scripting language
2. **Set Up Environment**: Configure runtime dependencies
3. **Add Error Handling**: Implement robust error checking
4. **Configure Linting**: Use ShellCheck, ESLint, or PHPCS as appropriate
5. **Add Documentation**: Include usage instructions and examples

## Configuration Files

This directory inherits configuration from `00-global/`:

- `.shellcheckrc` - Shell script linting rules
- `.eslintrc.js` - JavaScript linting for Node.js scripts
- `.phpcs.xml.dist` - PHP linting for WordPress scripts
- `.github/workflows/` - CI/CD for script testing

## Script Types

### Shell Scripts

- Use bash for compatibility
- Include proper shebang: `#!/bin/bash`
- Set strict mode: `set -euo pipefail`
- Use functions for reusable code
- Add help/usage messages

### Node.js Scripts

- Use modern JavaScript (ES2022+)
- Include proper package.json
- Use npm scripts for common tasks
- Handle async operations properly
- Include error handling and logging

### PHP Scripts

- Follow WordPress coding standards
- Use WP-CLI when appropriate
- Include proper error handling
- Validate input parameters
- Use WordPress functions when available

## Best Practices

### General Guidelines

1. **Documentation**: Include clear usage instructions
2. **Error Handling**: Fail fast and provide helpful error messages
3. **Logging**: Output meaningful progress and debug information
4. **Validation**: Validate inputs and environment requirements
5. **Testing**: Include tests for critical functionality
6. **Security**: Sanitize inputs and avoid security vulnerabilities

### Shell Script Best Practices

```bash
#!/bin/bash

# Strict mode
set -euo pipefail

# Global variables
readonly SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
readonly SCRIPT_NAME="$(basename "$0")"

# Functions
usage() {
    echo "Usage: $SCRIPT_NAME [options]"
    echo "  -h, --help    Show this help message"
    echo "  -v, --verbose Enable verbose output"
}

main() {
    # Main script logic here
    echo "Script execution completed successfully"
}

# Parse command line arguments
while [[ $# -gt 0 ]]; do
    case $1 in
        -h|--help)
            usage
            exit 0
            ;;
        -v|--verbose)
            set -x
            shift
            ;;
        *)
            echo "Unknown option: $1" >&2
            usage >&2
            exit 1
            ;;
    esac
done

# Execute main function
main "$@"
```

### Node.js Script Template

```javascript
#!/usr/bin/env node

/**
 * Script description here
 */

const fs = require('fs').promises;
const path = require('path');

// Configuration
const config = {
    // Default configuration options
};

// Helper functions
function showUsage() {
    console.log(`Usage: ${path.basename(__filename)} [options]`);
    console.log('  -h, --help     Show this help message');
    console.log('  -v, --verbose  Enable verbose output');
}

async function main() {
    try {
        // Main script logic here
        console.log('Script completed successfully');
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
}

// Parse command line arguments
const args = process.argv.slice(2);
if (args.includes('-h') || args.includes('--help')) {
    showUsage();
    process.exit(0);
}

// Execute main function
main().catch(error => {
    console.error('Unhandled error:', error);
    process.exit(1);
});
```

## Common Script Categories

### Build Scripts

- Asset compilation (CSS, JS)
- Image optimization
- File concatenation and minification
- Development server setup

### Deployment Scripts

- Environment setup
- Database migrations
- File synchronization
- Cache clearing

### Development Tools

- Code scaffolding
- Environment configuration
- Database seeding
- Test data generation

### Maintenance Scripts

- Log rotation and cleanup
- Database optimization
- Backup creation
- Health checks

## Testing Scripts

Include tests for your scripts:

- **Unit tests**: Test individual functions
- **Integration tests**: Test script workflows
- **End-to-end tests**: Test complete scenarios
- **Performance tests**: Measure script efficiency

## Security Considerations

1. **Input Validation**: Always validate and sanitize inputs
2. **Permission Checks**: Verify necessary permissions before executing
3. **Secure Defaults**: Use secure default configurations
4. **Logging**: Log actions without exposing sensitive data
5. **Error Messages**: Avoid revealing system information in errors

## Resources

- [Bash Style Guide](https://google.github.io/styleguide/shellguide.html)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [WP-CLI Documentation](https://wp-cli.org/)
- [ShellCheck](https://www.shellcheck.net/) - Shell script linter

---

*This template is part of the LightSpeedWP defaults repository, providing standardized configurations and guidelines for consistent development practices across all projects.*