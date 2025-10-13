# 05-block-theme

This directory contains templates and guidelines for block theme projects within the LightSpeedWP ecosystem.

## Purpose

Block themes are modern WordPress themes built for the Full Site Editing (FSE) experience, utilizing blocks for all theme elements including headers, footers, and page layouts.

## What's Included

This template provides:

- Complete block theme structure following WordPress standards
- Theme.json configuration for design system management
- Block template and template part files
- Modern CSS with custom properties integration
- Block pattern library for quick site building
- Accessibility and performance optimizations

## Project Structure

```
block-theme/
├── style.css                   # Main theme stylesheet with header
├── functions.php               # Theme setup and enhancements
├── index.php                   # Fallback template (required)
├── theme.json                  # Theme configuration and design system
├── templates/                  # Block templates
│   ├── index.html
│   ├── front-page.html
│   ├── single.html
│   ├── page.html
│   ├── archive.html
│   └── 404.html
├── parts/                      # Template parts
│   ├── header.html
│   ├── footer.html
│   ├── sidebar.html
│   └── post-meta.html
├── patterns/                   # Block patterns
│   ├── hero-section.php
│   ├── call-to-action.php
│   └── testimonials.php
├── assets/                     # Static assets
│   ├── css/
│   ├── js/
│   └── images/
├── inc/                        # PHP includes
│   ├── theme-setup.php
│   ├── block-patterns.php
│   └── customizer.php
├── languages/                  # Translation files
├── screenshot.png              # Theme screenshot
├── readme.txt                  # Theme description
└── README.md                  # Development documentation
```

## Getting Started

1. **Clone Template**: Start with the block theme template
2. **Configure Theme**: Update style.css header and theme.json
3. **Design System**: Customize colors, typography, and spacing
4. **Create Templates**: Build your block templates and parts
5. **Add Patterns**: Create useful block patterns for users

## Configuration Files

This directory inherits configuration from `00-global/`:

- `.stylelintrc.js` - CSS/SCSS linting
- `.prettierrc.json` - Code formatting  
- `.phpcs.xml.dist` - PHP linting with WordPress standards
- `.markdownlint.json` - Markdown linting for documentation

## Theme.json Configuration

The theme.json file is the heart of block themes:

```json
{
    "$schema": "https://schemas.wp.org/trunk/theme.json",
    "version": 2,
    "settings": {
        "appearanceTools": true,
        "useRootPaddingAwareAlignments": true,
        "color": {
            "palette": [
                {
                    "slug": "primary",
                    "color": "#0073aa",
                    "name": "Primary"
                },
                {
                    "slug": "secondary", 
                    "color": "#005177",
                    "name": "Secondary"
                },
                {
                    "slug": "background",
                    "color": "#ffffff",
                    "name": "Background"
                },
                {
                    "slug": "foreground",
                    "color": "#000000",
                    "name": "Foreground"
                }
            ]
        },
        "typography": {
            "fontFamilies": [
                {
                    "fontFamily": "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen-Sans, Ubuntu, Cantarell, 'Helvetica Neue', sans-serif",
                    "name": "System Font",
                    "slug": "system-font"
                }
            ],
            "fontSizes": [
                {
                    "size": "0.875rem",
                    "slug": "small"
                },
                {
                    "size": "1rem", 
                    "slug": "medium"
                },
                {
                    "size": "1.25rem",
                    "slug": "large"
                },
                {
                    "size": "2rem",
                    "slug": "x-large"
                }
            ]
        },
        "spacing": {
            "spacingSizes": [
                {
                    "size": "0.5rem",
                    "slug": "20"
                },
                {
                    "size": "1rem",
                    "slug": "30"
                },
                {
                    "size": "2rem", 
                    "slug": "40"
                },
                {
                    "size": "3rem",
                    "slug": "50"
                }
            ]
        },
        "layout": {
            "contentSize": "650px",
            "wideSize": "1200px"
        }
    }
}
```

## Block Templates

Create HTML templates using block markup:

```html
<!-- wp:template-part {"slug":"header","tagName":"header"} /-->

<main class="wp-block-group">
    <!-- wp:group {"layout":{"type":"constrained"}} -->
    <div class="wp-block-group">
        <!-- wp:post-title {"level":1} /-->
        <!-- wp:post-content /-->
    </div>
    <!-- /wp:group -->
</main>

<!-- wp:template-part {"slug":"footer","tagName":"footer"} /-->
```

## Template Parts

Reusable template components:

```html
<!-- parts/header.html -->
<!-- wp:group {"layout":{"type":"flex","justifyContent":"space-between"}} -->
<div class="wp-block-group">
    <!-- wp:site-title /-->
    <!-- wp:navigation /-->
</div>
<!-- /wp:group -->
```

## Block Patterns

Register custom block patterns:

```php
<?php
// patterns/hero-section.php

register_block_pattern(
    'mytheme/hero-section',
    array(
        'title'       => __('Hero Section', 'mytheme'),
        'description' => __('A large hero section with background image and call-to-action.', 'mytheme'),
        'content'     => '<!-- wp:cover {"url":"' . get_template_directory_uri() . '/assets/images/hero-bg.jpg","align":"full"} -->
        <div class="wp-block-cover alignfull">
            <span aria-hidden="true" class="wp-block-cover__background"></span>
            <img class="wp-block-cover__image-background" alt="" src="' . get_template_directory_uri() . '/assets/images/hero-bg.jpg" data-object-fit="cover"/>
            <div class="wp-block-cover__inner-container">
                <!-- wp:heading {"textAlign":"center","level":1,"fontSize":"x-large"} -->
                <h1 class="has-text-align-center has-x-large-font-size">Welcome to Our Site</h1>
                <!-- /wp:heading -->
                
                <!-- wp:paragraph {"align":"center"} -->
                <p class="has-text-align-center">Discover amazing content and services.</p>
                <!-- /wp:paragraph -->
                
                <!-- wp:buttons {"layout":{"type":"flex","justifyContent":"center"}} -->
                <div class="wp-block-buttons">
                    <!-- wp:button -->
                    <div class="wp-block-button">
                        <a class="wp-block-button__link">Get Started</a>
                    </div>
                    <!-- /wp:button -->
                </div>
                <!-- /wp:buttons -->
            </div>
        </div>
        <!-- /wp:cover -->',
        'categories'  => array('featured', 'hero'),
    )
);
```

## Theme Functions

Essential theme setup:

```php
<?php
/**
 * Theme functions and definitions
 */

// Theme setup
function mytheme_setup() {
    // Add support for editor styles
    add_theme_support('editor-styles');
    
    // Enqueue editor styles
    add_editor_style('assets/css/editor-style.css');
    
    // Add support for responsive embeds
    add_theme_support('responsive-embeds');
    
    // Add support for post thumbnails
    add_theme_support('post-thumbnails');
    
    // Load theme textdomain
    load_theme_textdomain('mytheme', get_template_directory() . '/languages');
}
add_action('after_setup_theme', 'mytheme_setup');

// Enqueue theme styles
function mytheme_styles() {
    wp_enqueue_style(
        'mytheme-style',
        get_stylesheet_uri(),
        array(),
        wp_get_theme()->get('Version')
    );
}
add_action('wp_enqueue_scripts', 'mytheme_styles');
```

## Styling Best Practices

### CSS Custom Properties

Leverage theme.json for consistent styling:

```css
:root {
    --wp--preset--color--primary: #0073aa;
    --wp--preset--color--secondary: #005177;
    --wp--preset--spacing--40: 2rem;
}

.wp-block-button {
    border-radius: var(--wp--preset--spacing--20);
}
```

### Block-Specific Styles

Target specific blocks:

```css
/* Navigation block customization */
.wp-block-navigation-item a {
    text-decoration: none;
    transition: color 0.2s ease;
}

.wp-block-navigation-item a:hover {
    color: var(--wp--preset--color--primary);
}

/* Cover block enhancements */
.wp-block-cover {
    min-height: 50vh;
}

.wp-block-cover .wp-block-cover__inner-container {
    padding: var(--wp--preset--spacing--50);
}
```

## Accessibility Features

### Semantic HTML

Ensure proper HTML structure:

```html
<!-- Use semantic elements -->
<!-- wp:template-part {"slug":"header","tagName":"header"} /-->

<main class="wp-site-main">
    <!-- Main content -->
</main>

<!-- wp:template-part {"slug":"footer","tagName":"footer"} /-->
```

### Skip Links

Add skip navigation:

```php
<?php
function mytheme_skip_link() {
    echo '<a class="skip-link screen-reader-text" href="#content">' . 
         esc_html__('Skip to content', 'mytheme') . '</a>';
}
add_action('wp_body_open', 'mytheme_skip_link');
```

### Focus Styles

Ensure keyboard navigation:

```css
.wp-block-button__link:focus,
.wp-block-navigation-item a:focus {
    outline: 2px solid var(--wp--preset--color--primary);
    outline-offset: 2px;
}
```

## Performance Optimization

### Asset Loading

Optimize CSS and JavaScript loading:

```php
<?php
function mytheme_optimize_assets() {
    // Remove unused block styles
    wp_dequeue_style('wp-block-library-theme');
    
    // Load styles conditionally
    if (!is_admin() && !is_singular()) {
        wp_dequeue_style('wp-block-post-title');
    }
}
add_action('wp_enqueue_scripts', 'mytheme_optimize_assets', 100);
```

### Image Optimization

Add WebP support:

```php
<?php
function mytheme_webp_support($mime_types) {
    $mime_types['webp'] = 'image/webp';
    return $mime_types;
}
add_filter('upload_mimes', 'mytheme_webp_support');
```

## Testing

### Manual Testing

1. **Full Site Editing**: Test in the Site Editor
2. **Block Editor**: Verify block compatibility
3. **Frontend Display**: Check all template variations
4. **Accessibility**: Use screen readers and keyboard navigation
5. **Performance**: Test page load speeds

### Automated Testing

- **Theme Check**: Use the Theme Check plugin
- **Accessibility**: Test with automated tools
- **Performance**: Use PageSpeed Insights
- **Cross-browser**: Test in multiple browsers

## WordPress.org Theme Directory

### Preparation for Submission

1. **Follow Guidelines**: Review WordPress theme guidelines
2. **Code Standards**: Ensure code meets WordPress standards
3. **Accessibility**: Meet WCAG 2.1 AA requirements
4. **Testing**: Thorough testing across environments
5. **Documentation**: Complete readme.txt and documentation

### Required Files

- `style.css` with proper header
- `index.php` as fallback
- `screenshot.png` (1200×900px)
- `readme.txt` with theme information

## Resources

- [Block Theme Developer Handbook](https://developer.wordpress.org/themes/block-themes/)
- [Theme.json Reference](https://developer.wordpress.org/themes/advanced-topics/theme-json/)
- [Full Site Editing](https://developer.wordpress.org/block-editor/how-to-guides/themes/)
- [WordPress Coding Standards](https://developer.wordpress.org/coding-standards/)

---

*This template is part of the LightSpeedWP defaults repository, providing standardized configurations and guidelines for consistent development practices across all projects.*