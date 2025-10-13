# 04-multi-block-plugin

This directory contains templates and guidelines for multi-block plugin projects within the LightSpeedWP ecosystem.

## Purpose

Multi-block plugins are comprehensive WordPress plugins that provide multiple related Gutenberg blocks, often forming a cohesive block library or feature set.

## What's Included

This template provides:

- Scalable plugin architecture for multiple blocks
- Shared components and utilities system
- Centralized asset management
- Block library organization patterns
- Plugin settings and configuration management

## Project Structure

```
multi-block-plugin/
├── plugin-name.php              # Main plugin file
├── package.json                 # Node.js dependencies and scripts
├── webpack.config.js            # Build configuration
├── src/                         # Source files
│   ├── index.js                # Main entry point
│   ├── blocks/                 # Individual blocks
│   │   ├── block-one/
│   │   │   ├── block.json
│   │   │   ├── index.js
│   │   │   ├── edit.js
│   │   │   ├── save.js
│   │   │   └── style.scss
│   │   └── block-two/
│   │       └── ...
│   ├── components/             # Shared React components
│   │   ├── inspector/
│   │   ├── toolbar/
│   │   └── common/
│   ├── utils/                  # Shared utilities
│   │   ├── api.js
│   │   ├── helpers.js
│   │   └── constants.js
│   └── styles/                 # Global styles
│       ├── _variables.scss
│       ├── _mixins.scss
│       └── admin.scss
├── includes/                    # PHP classes and functions
│   ├── class-plugin.php
│   ├── class-blocks.php
│   ├── class-admin.php
│   └── blocks/
│       ├── class-block-one.php
│       └── class-block-two.php
├── build/                       # Compiled assets (auto-generated)
├── assets/                      # Static assets
├── languages/                   # Translation files
├── readme.txt                   # WordPress.org plugin description
└── README.md                   # Development documentation
```

## Getting Started

1. **Clone Template**: Start with the multi-block template
2. **Configure Plugin**: Update main plugin file and package.json
3. **Plan Block Architecture**: Design your block relationships
4. **Install Dependencies**: Run `npm install`
5. **Development**: Use `npm run start` for development

## Configuration Files

This directory inherits configuration from `00-global/`:

- `.eslintrc.js` - JavaScript linting with WordPress standards
- `.stylelintrc.js` - CSS/SCSS linting
- `.prettierrc.json` - Code formatting
- `.phpcs.xml.dist` - PHP linting with WordPress standards
- `composer.json` - PHP dependencies and tools

## Plugin Architecture

### Main Plugin Class

```php
<?php
/**
 * Plugin Name: My Block Library
 * Description: A comprehensive collection of custom blocks.
 * Version: 1.0.0
 * Text Domain: my-block-library
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

// Define plugin constants
define('MY_BLOCKS_VERSION', '1.0.0');
define('MY_BLOCKS_URL', plugin_dir_url(__FILE__));
define('MY_BLOCKS_PATH', plugin_dir_path(__FILE__));

// Include the main plugin class
require_once MY_BLOCKS_PATH . 'includes/class-plugin.php';

// Initialize the plugin
function my_blocks_init() {
    return My_Blocks\Plugin::get_instance();
}
add_action('plugins_loaded', 'my_blocks_init');
```

### Block Registration System

Centralized block registration:

```php
<?php
namespace My_Blocks;

class Blocks {
    private $blocks = [];
    
    public function __construct() {
        add_action('init', array($this, 'register_blocks'));
    }
    
    public function register_blocks() {
        $blocks = [
            'block-one',
            'block-two',
            'block-three'
        ];
        
        foreach ($blocks as $block_name) {
            $this->register_block($block_name);
        }
    }
    
    private function register_block($block_name) {
        $block_path = MY_BLOCKS_PATH . "src/blocks/{$block_name}/";
        
        if (file_exists($block_path . 'block.json')) {
            register_block_type($block_path);
        }
    }
}
```

### Shared Components

Create reusable React components:

```javascript
// src/components/inspector/ColorPanel.js
import { __ } from '@wordpress/i18n';
import { PanelBody, ColorPalette } from '@wordpress/components';

export default function ColorPanel({ 
    title = __('Colors', 'my-block-library'),
    colors,
    onChange,
    value 
}) {
    return (
        <PanelBody title={title}>
            <ColorPalette
                colors={colors}
                value={value}
                onChange={onChange}
            />
        </PanelBody>
    );
}
```

### Asset Management

Centralized asset enqueuing:

```php
<?php
namespace My_Blocks;

class Assets {
    public function __construct() {
        add_action('enqueue_block_editor_assets', array($this, 'enqueue_editor_assets'));
        add_action('enqueue_block_assets', array($this, 'enqueue_block_assets'));
    }
    
    public function enqueue_editor_assets() {
        $asset_file = include(MY_BLOCKS_PATH . 'build/index.asset.php');
        
        wp_enqueue_script(
            'my-blocks-editor',
            MY_BLOCKS_URL . 'build/index.js',
            $asset_file['dependencies'],
            $asset_file['version']
        );
        
        wp_enqueue_style(
            'my-blocks-editor',
            MY_BLOCKS_URL . 'build/index.css',
            array('wp-edit-blocks'),
            $asset_file['version']
        );
    }
}
```

## Block Organization Patterns

### Category-Based Organization

Group blocks by functionality:

```javascript
// src/blocks/index.js
import * as contentBlocks from './content';
import * as layoutBlocks from './layout';
import * as mediaBlocks from './media';

export const blocks = {
    ...contentBlocks,
    ...layoutBlocks,
    ...mediaBlocks
};
```

### Feature-Based Organization

Organize by related features:

```
src/blocks/
├── content-suite/          # Content creation blocks
│   ├── rich-text/
│   ├── testimonial/
│   └── call-to-action/
├── layout-suite/           # Layout and structure blocks
│   ├── container/
│   ├── columns/
│   └── grid/
└── interactive-suite/      # Interactive blocks
    ├── accordion/
    ├── tabs/
    └── modal/
```

## Advanced Features

### Block Variations

Create multiple configurations:

```javascript
import { __ } from '@wordpress/i18n';

const variations = [
    {
        name: 'default',
        title: __('Default Card', 'my-block-library'),
        isDefault: true,
        attributes: {
            style: 'default'
        }
    },
    {
        name: 'featured',
        title: __('Featured Card', 'my-block-library'),
        attributes: {
            style: 'featured',
            highlighted: true
        }
    }
];

wp.blocks.registerBlockVariation('my-blocks/card', variations);
```

### Block Patterns

Provide pre-configured layouts:

```php
<?php
function my_blocks_register_patterns() {
    register_block_pattern(
        'my-blocks/hero-section',
        array(
            'title'       => __('Hero Section', 'my-block-library'),
            'description' => __('A hero section with heading and CTA.', 'my-block-library'),
            'content'     => '<!-- wp:my-blocks/hero {"align":"full"} -->
                <div class="wp-block-my-blocks-hero alignfull">
                    <!-- wp:heading {"level":1} -->
                    <h1>Welcome to Our Site</h1>
                    <!-- /wp:heading -->
                </div>
                <!-- /wp:my-blocks/hero -->',
            'categories'  => array('featured', 'my-blocks'),
        )
    );
}
add_action('init', 'my_blocks_register_patterns');
```

### Plugin Settings

Admin settings panel:

```php
<?php
namespace My_Blocks;

class Admin {
    public function __construct() {
        add_action('admin_menu', array($this, 'add_admin_menu'));
        add_action('admin_init', array($this, 'register_settings'));
    }
    
    public function add_admin_menu() {
        add_options_page(
            __('My Block Library Settings', 'my-block-library'),
            __('Block Library', 'my-block-library'),
            'manage_options',
            'my-block-library',
            array($this, 'admin_page')
        );
    }
}
```

## Performance Optimization

### Code Splitting

Split blocks into separate chunks:

```javascript
// webpack.config.js
module.exports = {
    entry: {
        'index': './src/index.js',
        'content-blocks': './src/blocks/content/index.js',
        'layout-blocks': './src/blocks/layout/index.js'
    },
    optimization: {
        splitChunks: {
            chunks: 'all',
            cacheGroups: {
                vendor: {
                    test: /[\\/]node_modules[\\/]/,
                    name: 'vendors',
                    chunks: 'all'
                }
            }
        }
    }
};
```

### Lazy Loading

Load blocks only when needed:

```javascript
import { lazy, Suspense } from '@wordpress/element';

const LazyBlock = lazy(() => import('./heavy-block/edit'));

export default function Edit(props) {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <LazyBlock {...props} />
        </Suspense>
    );
}
```

## Testing Strategy

### Component Testing

Test shared components:

```javascript
// tests/components/ColorPanel.test.js
import { render, screen } from '@testing-library/react';
import ColorPanel from '../src/components/inspector/ColorPanel';

describe('ColorPanel', () => {
    test('renders with default title', () => {
        render(<ColorPanel colors={[]} />);
        expect(screen.getByText('Colors')).toBeInTheDocument();
    });
});
```

### Integration Testing

Test block registration and functionality:

```php
<?php
class Test_Block_Registration extends WP_UnitTestCase {
    public function test_blocks_are_registered() {
        $registered_blocks = WP_Block_Type_Registry::get_instance()->get_all_registered();
        
        $this->assertArrayHasKey('my-blocks/hero', $registered_blocks);
        $this->assertArrayHasKey('my-blocks/card', $registered_blocks);
    }
}
```

## Deployment Considerations

### WordPress.org Plugin Directory

- Follow plugin guidelines for multi-block plugins
- Provide comprehensive documentation
- Include block patterns and variations
- Optimize for performance and accessibility

### Premium Plugin Distribution

- Implement licensing system if needed
- Provide update mechanisms
- Include premium support channels
- Consider freemium model

## Resources

- [Block Editor Handbook](https://developer.wordpress.org/block-editor/)
- [WordPress Plugin Handbook](https://developer.wordpress.org/plugins/)
- [React Documentation](https://reactjs.org/docs/)
- [WordPress Block Development Examples](https://github.com/WordPress/block-development-examples)

---

*This template is part of the LightSpeedWP defaults repository, providing standardized configurations and guidelines for consistent development practices across all projects.*