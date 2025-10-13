# 03-single-block-plugin

This directory contains templates and guidelines for single-block plugin projects within the LightSpeedWP ecosystem.

## Purpose

Single-block plugins are focused WordPress plugins that provide one specific Gutenberg block, following the principle of doing one thing well.

## What's Included

This template provides:

- Modern WordPress block development setup
- Block.json configuration templates
- JavaScript/TypeScript templates for block functionality
- PHP templates for server-side rendering and registration
- SCSS templates for block styling
- Build process configuration (webpack/wp-scripts)

## Project Structure

```
single-block-plugin/
├── plugin-name.php              # Main plugin file
├── block.json                   # Block configuration
├── package.json                 # Node.js dependencies and scripts
├── webpack.config.js            # Build configuration
├── src/                         # Source files
│   ├── index.js                # Block registration
│   ├── edit.js                 # Block editor interface
│   ├── save.js                 # Block save function
│   ├── style.scss              # Frontend styles
│   └── editor.scss             # Editor-only styles
├── build/                       # Compiled assets (auto-generated)
├── languages/                   # Translation files
├── assets/                      # Static assets
├── readme.txt                   # WordPress.org plugin description
└── README.md                   # Development documentation
```

## Getting Started

1. **Clone Template**: Start with the single-block template
2. **Configure Block**: Update block.json with your block details
3. **Install Dependencies**: Run `npm install`
4. **Development**: Use `npm run start` for development
5. **Build**: Use `npm run build` for production

## Configuration Files

This directory inherits configuration from `00-global/`:

- `.eslintrc.js` - JavaScript linting with WordPress standards
- `.stylelintrc.js` - CSS/SCSS linting
- `.prettierrc.json` - Code formatting
- `.phpcs.xml.dist` - PHP linting with WordPress standards
- `composer.json` - PHP dependencies and tools

## Block Development

### Block Registration

Use the modern block.json approach:

```json
{
    "$schema": "https://schemas.wp.org/trunk/block.json",
    "apiVersion": 3,
    "name": "lightspeedwp/my-block",
    "version": "1.0.0",
    "title": "My Block",
    "category": "widgets",
    "icon": "smiley",
    "description": "A custom block for specific functionality.",
    "keywords": ["lightspeedwp", "custom"],
    "textdomain": "my-block",
    "attributes": {
        "content": {
            "type": "string",
            "source": "html",
            "selector": "p"
        }
    },
    "supports": {
        "html": false,
        "color": {
            "background": true,
            "text": true
        },
        "spacing": {
            "padding": true,
            "margin": true
        }
    },
    "editorScript": "file:./build/index.js",
    "editorStyle": "file:./build/index.css",
    "style": "file:./build/style-index.css"
}
```

### JavaScript Development

Modern React development with WordPress components:

```javascript
import { __ } from '@wordpress/i18n';
import { useBlockProps, RichText } from '@wordpress/block-editor';

export default function Edit({ attributes, setAttributes }) {
    const { content } = attributes;
    const blockProps = useBlockProps();

    return (
        <div {...blockProps}>
            <RichText
                tagName="p"
                value={content}
                onChange={(content) => setAttributes({ content })}
                placeholder={__('Enter your content...', 'my-block')}
            />
        </div>
    );
}
```

### PHP Integration

Server-side rendering and dynamic functionality:

```php
<?php
/**
 * Plugin Name: My Block
 * Description: A custom block for specific functionality.
 * Version: 1.0.0
 * Text Domain: my-block
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

// Register the block
function my_block_register_block() {
    register_block_type(__DIR__ . '/build');
}
add_action('init', 'my_block_register_block');

// Enqueue block assets
function my_block_enqueue_assets() {
    wp_enqueue_script(
        'my-block-script',
        plugin_dir_url(__FILE__) . 'build/index.js',
        array('wp-blocks', 'wp-i18n', 'wp-element', 'wp-editor'),
        filemtime(plugin_dir_path(__FILE__) . 'build/index.js')
    );
}
add_action('enqueue_block_editor_assets', 'my_block_enqueue_assets');
```

## WordPress Standards

### Coding Standards

- **PHP**: Follow WordPress PHP Coding Standards (WPCS)
- **JavaScript**: Follow WordPress JavaScript Coding Standards
- **CSS**: Follow WordPress CSS Coding Standards
- **Accessibility**: Ensure WCAG 2.1 AA compliance

### Internationalization

- Use `__()`, `_e()`, `_n()` for PHP strings
- Use `@wordpress/i18n` for JavaScript strings
- Generate `.pot` files for translation
- Test with different locales

### Security Best Practices

- Sanitize all inputs with `sanitize_text_field()`, etc.
- Escape all outputs with `esc_html()`, `esc_url()`, etc.
- Use nonces for form submissions
- Validate user capabilities with `current_user_can()`

## Block Features

### Common Block Supports

Enable WordPress core features in your block:

- **Color Support**: Background and text colors
- **Typography**: Font size, line height, etc.
- **Spacing**: Padding and margin controls
- **Border**: Border radius, width, color
- **Position**: Sticky positioning support

### Advanced Features

- **Dynamic Blocks**: Server-side rendering with PHP
- **Block Variations**: Multiple configurations of the same block
- **Block Patterns**: Pre-configured block combinations
- **Block Transforms**: Convert from/to other blocks
- **Inner Blocks**: Support for nested block content

## Testing

### Manual Testing

1. **Block Editor**: Test in Gutenberg editor
2. **Frontend**: Verify display on frontend
3. **Themes**: Test with different WordPress themes
4. **Devices**: Test responsive behavior
5. **Browsers**: Cross-browser compatibility

### Automated Testing

- **JavaScript**: Jest unit tests for components
- **PHP**: PHPUnit tests for server-side functionality
- **E2E**: Playwright/Cypress for integration tests
- **Accessibility**: axe-core automated accessibility testing

## Performance Considerations

1. **Bundle Size**: Keep JavaScript bundles small
2. **Lazy Loading**: Load assets only when needed
3. **Caching**: Implement proper caching strategies
4. **Image Optimization**: Optimize block-related images
5. **Database Queries**: Minimize and optimize queries

## WordPress.org Plugin Directory

### Preparation for Submission

1. **Follow Guidelines**: Read WordPress.org plugin guidelines
2. **Code Review**: Ensure code meets standards
3. **Testing**: Thorough testing across environments
4. **Documentation**: Complete readme.txt file
5. **Assets**: Prepare plugin banner and icon

### Readme.txt Template

```
=== My Block ===
Contributors: lightspeedwp
Tags: block, gutenberg, custom
Requires at least: 6.0
Tested up to: 6.4
Requires PHP: 7.4
Stable tag: 1.0.0
License: GPL v3 or later
License URI: https://www.gnu.org/licenses/gpl-3.0.html

Short description of your block plugin.

== Description ==

Detailed description of what your block does and why it's useful.

== Installation ==

1. Upload the plugin files to `/wp-content/plugins/my-block/`
2. Activate the plugin through the 'Plugins' screen in WordPress
3. Add the block through the Gutenberg block editor

== Changelog ==

= 1.0.0 =
* Initial release
```

## Resources

- [Block Editor Handbook](https://developer.wordpress.org/block-editor/)
- [WordPress Coding Standards](https://developer.wordpress.org/coding-standards/)
- [@wordpress/create-block](https://developer.wordpress.org/block-editor/reference-guides/packages/packages-create-block/)
- [Block Development Examples](https://github.com/WordPress/block-development-examples)

---

*This template is part of the LightSpeedWP defaults repository, providing standardized configurations and guidelines for consistent development practices across all projects.*