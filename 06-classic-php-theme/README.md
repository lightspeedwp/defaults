# 06-classic-php-theme

This directory contains templates and guidelines for classic PHP theme projects within the LightSpeedWP ecosystem.

## Purpose

Classic PHP themes are traditional WordPress themes built with PHP template files, providing full control over theme structure and functionality while maintaining compatibility with older WordPress installations.

## What's Included

This template provides:

- Complete classic theme structure following WordPress standards
- PHP template hierarchy implementation
- Custom post type and field support
- Customizer integration
- Widget and menu support
- SCSS/CSS build system
- JavaScript functionality

## Project Structure

```
classic-php-theme/
├── style.css                   # Main theme stylesheet with header
├── index.php                   # Main template file (required)
├── functions.php               # Theme setup and functionality
├── screenshot.png              # Theme screenshot
├── readme.txt                  # Theme description
├── template-parts/             # Reusable template parts
│   ├── header/
│   ├── footer/
│   ├── content/
│   └── navigation/
├── inc/                        # PHP includes
│   ├── theme-setup.php
│   ├── customizer.php
│   ├── template-functions.php
│   ├── template-tags.php
│   └── custom-post-types.php
├── assets/                     # Source assets
│   ├── scss/
│   │   ├── style.scss
│   │   ├── _variables.scss
│   │   ├── _mixins.scss
│   │   └── components/
│   ├── js/
│   │   ├── main.js
│   │   ├── customizer.js
│   │   └── navigation.js
│   └── images/
├── css/                        # Compiled CSS (auto-generated)
├── js/                         # Compiled JS (auto-generated)
├── languages/                  # Translation files
├── page-templates/             # Custom page templates
│   ├── front-page.php
│   ├── page-full-width.php
│   └── page-landing.php
├── template-pages/             # Template hierarchy files
│   ├── single.php
│   ├── archive.php
│   ├── page.php
│   ├── home.php
│   ├── search.php
│   └── 404.php
├── woocommerce/               # WooCommerce templates (if needed)
└── vendor/                    # Composer dependencies
```

## Getting Started

1. **Clone Template**: Start with the classic theme template
2. **Configure Theme**: Update style.css header and theme information
3. **Install Dependencies**: Run `npm install` and `composer install`
4. **Build Assets**: Use build system for SCSS and JS compilation
5. **Customize**: Modify templates and functionality as needed

## Configuration Files

This directory inherits configuration from `00-global/`:

- `.eslintrc.js` - JavaScript linting
- `.stylelintrc.js` - CSS/SCSS linting
- `.prettierrc.json` - Code formatting
- `.phpcs.xml.dist` - PHP linting with WordPress standards
- `composer.json` - PHP dependencies and tools

## Theme Header

Essential theme information in style.css:

```css
/*
Theme Name: My Classic Theme
Description: A modern classic WordPress theme built with performance and accessibility in mind.
Version: 1.0.0
Author: LightSpeedWP
Author URI: https://lightspeedwp.com
Text Domain: my-classic-theme
Domain Path: /languages
Requires at least: 5.0
Tested up to: 6.4
Requires PHP: 7.4
License: GPL v3 or later
License URI: https://www.gnu.org/licenses/gpl-3.0.html
Tags: custom-background, custom-colors, custom-header, custom-logo, custom-menu, featured-images, footer-widgets, full-width-template, rtl-language-support, sticky-post, theme-options, threaded-comments, translation-ready, blog, portfolio, photography
*/
```

## Theme Setup

Essential functions.php setup:

```php
<?php
/**
 * Theme functions and definitions
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

// Define theme constants
define('THEME_VERSION', '1.0.0');
define('THEME_DIR', get_template_directory());
define('THEME_URL', get_template_directory_uri());

// Include theme setup files
require_once THEME_DIR . '/inc/theme-setup.php';
require_once THEME_DIR . '/inc/customizer.php';
require_once THEME_DIR . '/inc/template-functions.php';
require_once THEME_DIR . '/inc/template-tags.php';

// Theme setup function
function my_theme_setup() {
    // Make theme available for translation
    load_theme_textdomain('my-classic-theme', THEME_DIR . '/languages');

    // Add default posts and comments RSS feed links to head
    add_theme_support('automatic-feed-links');

    // Let WordPress manage the document title
    add_theme_support('title-tag');

    // Enable support for Post Thumbnails on posts and pages
    add_theme_support('post-thumbnails');

    // Register navigation menus
    register_nav_menus(array(
        'primary' => esc_html__('Primary Menu', 'my-classic-theme'),
        'footer'  => esc_html__('Footer Menu', 'my-classic-theme'),
    ));

    // Switch default core markup to output valid HTML5
    add_theme_support('html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script',
    ));

    // Add theme support for selective refresh for widgets
    add_theme_support('customize-selective-refresh-widgets');

    // Add support for custom backgrounds
    add_theme_support('custom-background', array(
        'default-color' => 'ffffff',
        'default-image' => '',
    ));

    // Add support for custom logos
    add_theme_support('custom-logo', array(
        'height'      => 250,
        'width'       => 250,
        'flex-width'  => true,
        'flex-height' => true,
    ));

    // Add support for wide alignment
    add_theme_support('align-wide');

    // Add support for block editor styles
    add_theme_support('wp-block-styles');

    // Add support for editor styles
    add_theme_support('editor-styles');
    add_editor_style('css/editor-style.css');

    // Add support for responsive embeds
    add_theme_support('responsive-embeds');
}
add_action('after_setup_theme', 'my_theme_setup');
```

## Template Hierarchy

### Main Templates

```php
<?php
// index.php - Main template
get_header(); ?>

<main id="primary" class="site-main">
    <?php if (have_posts()) : ?>
        <div class="posts-container">
            <?php while (have_posts()) : the_post(); ?>
                <?php get_template_part('template-parts/content/content', get_post_type()); ?>
            <?php endwhile; ?>
        </div>

        <?php the_posts_navigation(); ?>
    <?php else : ?>
        <?php get_template_part('template-parts/content/content', 'none'); ?>
    <?php endif; ?>
</main>

<?php
get_sidebar();
get_footer();
```

### Single Post Template

```php
<?php
// single.php
get_header(); ?>

<main id="primary" class="site-main">
    <?php while (have_posts()) : the_post(); ?>
        <article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
            <header class="entry-header">
                <?php the_title('<h1 class="entry-title">', '</h1>'); ?>
                
                <?php if ('post' === get_post_type()) : ?>
                    <div class="entry-meta">
                        <?php my_theme_posted_on(); ?>
                        <?php my_theme_posted_by(); ?>
                    </div>
                <?php endif; ?>
            </header>

            <?php if (has_post_thumbnail()) : ?>
                <div class="post-thumbnail">
                    <?php the_post_thumbnail('large'); ?>
                </div>
            <?php endif; ?>

            <div class="entry-content">
                <?php the_content(); ?>
                
                <?php wp_link_pages(array(
                    'before' => '<div class="page-links">' . esc_html__('Pages:', 'my-classic-theme'),
                    'after'  => '</div>',
                )); ?>
            </div>

            <footer class="entry-footer">
                <?php my_theme_entry_footer(); ?>
            </footer>
        </article>

        <?php the_post_navigation(); ?>

        <?php if (comments_open() || get_comments_number()) : ?>
            <?php comments_template(); ?>
        <?php endif; ?>
    <?php endwhile; ?>
</main>

<?php
get_sidebar();
get_footer();
```

## Template Parts

### Header Template Part

```php
<?php
// template-parts/header/site-branding.php
?>
<div class="site-branding">
    <?php if (has_custom_logo()) : ?>
        <div class="site-logo">
            <?php the_custom_logo(); ?>
        </div>
    <?php endif; ?>

    <?php if (is_front_page() && is_home()) : ?>
        <h1 class="site-title">
            <a href="<?php echo esc_url(home_url('/')); ?>" rel="home">
                <?php bloginfo('name'); ?>
            </a>
        </h1>
    <?php else : ?>
        <p class="site-title">
            <a href="<?php echo esc_url(home_url('/')); ?>" rel="home">
                <?php bloginfo('name'); ?>
            </a>
        </p>
    <?php endif; ?>

    <?php $description = get_bloginfo('description', 'display'); ?>
    <?php if ($description || is_customize_preview()) : ?>
        <p class="site-description"><?php echo $description; ?></p>
    <?php endif; ?>
</div>
```

### Content Template Part

```php
<?php
// template-parts/content/content.php
?>
<article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
    <header class="entry-header">
        <?php if (is_singular()) : ?>
            <?php the_title('<h1 class="entry-title">', '</h1>'); ?>
        <?php else : ?>
            <?php the_title('<h2 class="entry-title"><a href="' . esc_url(get_permalink()) . '" rel="bookmark">', '</a></h2>'); ?>
        <?php endif; ?>

        <?php if ('post' === get_post_type()) : ?>
            <div class="entry-meta">
                <?php my_theme_posted_on(); ?>
            </div>
        <?php endif; ?>
    </header>

    <?php if (has_post_thumbnail() && !is_singular()) : ?>
        <div class="post-thumbnail">
            <a href="<?php the_permalink(); ?>">
                <?php the_post_thumbnail('medium'); ?>
            </a>
        </div>
    <?php endif; ?>

    <div class="entry-content">
        <?php if (is_singular()) : ?>
            <?php the_content(); ?>
        <?php else : ?>
            <?php the_excerpt(); ?>
        <?php endif; ?>
    </div>

    <footer class="entry-footer">
        <?php my_theme_entry_footer(); ?>
    </footer>
</article>
```

## Customizer Integration

### Theme Options

```php
<?php
// inc/customizer.php

function my_theme_customize_register($wp_customize) {
    // Add custom section
    $wp_customize->add_section('my_theme_options', array(
        'title'    => __('Theme Options', 'my-classic-theme'),
        'priority' => 130,
    ));

    // Add setting for footer text
    $wp_customize->add_setting('footer_text', array(
        'default'           => '',
        'sanitize_callback' => 'sanitize_text_field',
        'transport'         => 'postMessage',
    ));

    // Add control for footer text
    $wp_customize->add_control('footer_text', array(
        'label'   => __('Footer Text', 'my-classic-theme'),
        'section' => 'my_theme_options',
        'type'    => 'text',
    ));

    // Selective refresh for footer text
    $wp_customize->selective_refresh->add_partial('footer_text', array(
        'selector'        => '.site-info',
        'render_callback' => 'my_theme_customize_partial_footer_text',
    ));
}
add_action('customize_register', 'my_theme_customize_register');

// Render callback for footer text
function my_theme_customize_partial_footer_text() {
    return get_theme_mod('footer_text', '');
}
```

## Widget Areas

```php
<?php
// Register widget areas
function my_theme_widgets_init() {
    register_sidebar(array(
        'name'          => esc_html__('Primary Sidebar', 'my-classic-theme'),
        'id'            => 'sidebar-1',
        'description'   => esc_html__('Add widgets here.', 'my-classic-theme'),
        'before_widget' => '<section id="%1$s" class="widget %2$s">',
        'after_widget'  => '</section>',
        'before_title'  => '<h2 class="widget-title">',
        'after_title'   => '</h2>',
    ));

    register_sidebar(array(
        'name'          => esc_html__('Footer Widget 1', 'my-classic-theme'),
        'id'            => 'footer-1',
        'description'   => esc_html__('Add widgets here.', 'my-classic-theme'),
        'before_widget' => '<section id="%1$s" class="widget %2$s">',
        'after_widget'  => '</section>',
        'before_title'  => '<h2 class="widget-title">',
        'after_title'   => '</h2>',
    ));
}
add_action('widgets_init', 'my_theme_widgets_init');
```

## Asset Management

### Enqueue Scripts and Styles

```php
<?php
function my_theme_scripts() {
    // Main stylesheet
    wp_enqueue_style(
        'my-theme-style',
        get_stylesheet_uri(),
        array(),
        THEME_VERSION
    );

    // Custom CSS
    wp_enqueue_style(
        'my-theme-custom',
        THEME_URL . '/css/style.css',
        array('my-theme-style'),
        THEME_VERSION
    );

    // Main JavaScript
    wp_enqueue_script(
        'my-theme-script',
        THEME_URL . '/js/main.js',
        array('jquery'),
        THEME_VERSION,
        true
    );

    // Navigation script
    wp_enqueue_script(
        'my-theme-navigation',
        THEME_URL . '/js/navigation.js',
        array(),
        THEME_VERSION,
        true
    );

    // Skip link focus fix
    wp_enqueue_script(
        'my-theme-skip-link-focus-fix',
        THEME_URL . '/js/skip-link-focus-fix.js',
        array(),
        THEME_VERSION,
        true
    );

    // Comments script
    if (is_singular() && comments_open() && get_option('thread_comments')) {
        wp_enqueue_script('comment-reply');
    }

    // Localize script for AJAX
    wp_localize_script('my-theme-script', 'my_theme_ajax', array(
        'ajax_url' => admin_url('admin-ajax.php'),
        'nonce'    => wp_create_nonce('my_theme_nonce'),
    ));
}
add_action('wp_enqueue_scripts', 'my_theme_scripts');
```

## Build System

### Package.json Configuration

```json
{
  "name": "my-classic-theme",
  "version": "1.0.0",
  "description": "Classic WordPress theme",
  "scripts": {
    "build": "npm run build:css && npm run build:js",
    "build:css": "sass assets/scss:css --style=compressed",
    "build:js": "webpack --mode=production",
    "watch": "npm run watch:css & npm run watch:js",
    "watch:css": "sass assets/scss:css --watch",
    "watch:js": "webpack --mode=development --watch",
    "lint:css": "stylelint 'assets/scss/**/*.scss'",
    "lint:js": "eslint 'assets/js/**/*.js'",
    "lint:php": "composer lint"
  },
  "devDependencies": {
    "sass": "^1.69.0",
    "webpack": "^5.88.0",
    "webpack-cli": "^5.1.0",
    "@babel/core": "^7.22.0",
    "@babel/preset-env": "^7.22.0",
    "babel-loader": "^9.1.0"
  }
}
```

## Accessibility Features

### Skip Links

```php
<?php
// Add skip links to header
function my_theme_skip_links() {
    echo '<a class="skip-link screen-reader-text" href="#primary">' .
         esc_html__('Skip to content', 'my-classic-theme') . '</a>';
}
add_action('wp_body_open', 'my_theme_skip_links');
```

### Keyboard Navigation

```javascript
// assets/js/navigation.js
(function() {
    const siteNavigation = document.getElementById('site-navigation');
    const button = siteNavigation?.getElementsByTagName('button')[0];
    const menu = siteNavigation?.getElementsByTagName('ul')[0];

    if (!button || !menu) {
        return;
    }

    // Toggle menu visibility
    button.addEventListener('click', function() {
        if (menu.classList.contains('toggled')) {
            menu.classList.remove('toggled');
            button.setAttribute('aria-expanded', 'false');
        } else {
            menu.classList.add('toggled');
            button.setAttribute('aria-expanded', 'true');
        }
    });

    // Handle keyboard navigation
    const links = menu.getElementsByTagName('a');
    for (let i = 0; i < links.length; i++) {
        links[i].addEventListener('focus', toggleFocus, true);
        links[i].addEventListener('blur', toggleFocus, true);
    }

    function toggleFocus() {
        let self = this;
        while (self.parentNode.tagName !== 'UL') {
            if (self.classList.contains('focus')) {
                self.classList.remove('focus');
            } else {
                self.classList.add('focus');
            }
            self = self.parentNode;
        }
    }
})();
```

## Performance Optimization

### Conditional Asset Loading

```php
<?php
function my_theme_conditional_scripts() {
    // Load contact form script only on contact page
    if (is_page_template('page-contact.php')) {
        wp_enqueue_script('contact-form-validation');
    }
    
    // Load gallery script only when galleries are present
    if (has_shortcode(get_post()->post_content, 'gallery')) {
        wp_enqueue_script('gallery-lightbox');
    }
}
add_action('wp_enqueue_scripts', 'my_theme_conditional_scripts');
```

### Image Optimization

```php
<?php
function my_theme_custom_image_sizes() {
    add_image_size('hero-image', 1200, 600, true);
    add_image_size('card-image', 400, 300, true);
    add_image_size('thumbnail-large', 300, 300, true);
}
add_action('after_setup_theme', 'my_theme_custom_image_sizes');

// Add WebP support
function my_theme_webp_support($mime_types) {
    $mime_types['webp'] = 'image/webp';
    return $mime_types;
}
add_filter('upload_mimes', 'my_theme_webp_support');
```

## Testing

### Theme Check

Use the Theme Check plugin to validate your theme:

```bash
# Install Theme Check via WP-CLI
wp plugin install theme-check --activate

# Or use the online tool at:
# https://themecheck.info/
```

### Manual Testing

1. **Template Hierarchy**: Test all template files
2. **Responsive Design**: Test across different screen sizes
3. **Accessibility**: Use screen readers and keyboard navigation
4. **Performance**: Test page load speeds
5. **Cross-browser**: Test in multiple browsers

## WordPress.org Theme Directory

### Required Files

- `style.css` with proper header
- `index.php`
- `comments.php`
- `screenshot.png` (1200×900px)
- `readme.txt`

### Guidelines

1. Follow WordPress coding standards
2. Ensure GPL compatibility
3. Include proper escaping and sanitization
4. Meet accessibility requirements
5. Provide proper documentation

## Resources

- [Theme Developer Handbook](https://developer.wordpress.org/themes/)
- [Template Hierarchy](https://developer.wordpress.org/themes/basics/template-hierarchy/)
- [WordPress Coding Standards](https://developer.wordpress.org/coding-standards/)
- [Theme Review Guidelines](https://make.wordpress.org/themes/handbook/review/)

---

*This template is part of the LightSpeedWP defaults repository, providing standardized configurations and guidelines for consistent development practices across all projects.*