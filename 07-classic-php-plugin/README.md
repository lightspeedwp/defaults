# 07-classic-php-plugin

This directory contains templates and guidelines for classic PHP plugin projects within the LightSpeedWP ecosystem.

## Purpose

Classic PHP plugins are traditional WordPress plugins built primarily with PHP, focusing on backend functionality, admin interfaces, hooks, and WordPress core integration without relying on modern block editor features.

## What's Included

This template provides:

- Complete classic plugin structure following WordPress standards
- Admin interface and settings management
- Database table creation and management
- Custom post types and meta boxes
- AJAX functionality and security
- Cron job implementation
- Multisite compatibility
- Uninstall cleanup procedures

## Project Structure

```
classic-php-plugin/
├── plugin-name.php             # Main plugin file
├── uninstall.php              # Uninstall cleanup
├── readme.txt                 # WordPress.org plugin description
├── README.md                  # Development documentation
├── includes/                   # Core plugin files
│   ├── class-plugin.php       # Main plugin class
│   ├── class-admin.php        # Admin functionality
│   ├── class-public.php       # Public functionality
│   ├── class-database.php     # Database operations
│   ├── class-cron.php         # Scheduled tasks
│   └── class-ajax.php         # AJAX handlers
├── admin/                      # Admin interface
│   ├── css/
│   ├── js/
│   ├── partials/
│   │   ├── admin-display.php
│   │   ├── admin-settings.php
│   │   └── meta-box-display.php
│   └── class-admin-menu.php
├── public/                     # Public-facing functionality
│   ├── css/
│   ├── js/
│   ├── partials/
│   └── class-public-display.php
├── assets/                     # Shared assets
│   ├── images/
│   └── icons/
├── languages/                  # Translation files
├── tests/                      # Unit tests
│   ├── bootstrap.php
│   ├── test-plugin.php
│   └── includes/
└── vendor/                    # Composer dependencies
```

## Getting Started

1. **Clone Template**: Start with the classic plugin template
2. **Configure Plugin**: Update main plugin file header and constants
3. **Install Dependencies**: Run `composer install` for development tools
4. **Set Up Database**: Implement database tables if needed
5. **Build Features**: Add your plugin functionality

## Configuration Files

This directory inherits configuration from `00-global/`:

- `.phpcs.xml.dist` - PHP linting with WordPress standards
- `composer.json` - PHP dependencies and development tools
- `.eslintrc.js` - JavaScript linting (for admin scripts)
- `.github/workflows/` - CI/CD workflows

## Plugin Header

Essential plugin information:

```php
<?php
/**
 * Plugin Name: My Classic Plugin
 * Plugin URI: https://lightspeedwp.com/plugins/my-classic-plugin/
 * Description: A comprehensive WordPress plugin providing [functionality description].
 * Version: 1.0.0
 * Author: LightSpeedWP
 * Author URI: https://lightspeedwp.com/
 * License: GPL v3 or later
 * License URI: https://www.gnu.org/licenses/gpl-3.0.html
 * Text Domain: my-classic-plugin
 * Domain Path: /languages
 * Requires at least: 5.0
 * Tested up to: 6.4
 * Requires PHP: 7.4
 * Network: false
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

// Define plugin constants
define('MY_PLUGIN_VERSION', '1.0.0');
define('MY_PLUGIN_URL', plugin_dir_url(__FILE__));
define('MY_PLUGIN_PATH', plugin_dir_path(__FILE__));
define('MY_PLUGIN_BASENAME', plugin_basename(__FILE__));

// Include the main plugin class
require_once MY_PLUGIN_PATH . 'includes/class-plugin.php';

// Initialize the plugin
function my_plugin_init() {
    return My_Plugin\Plugin::get_instance();
}

// Hook into plugins_loaded to ensure WordPress is fully loaded
add_action('plugins_loaded', 'my_plugin_init');
```

## Main Plugin Class

Singleton pattern for plugin initialization:

```php
<?php
namespace My_Plugin;

/**
 * Main Plugin Class
 */
class Plugin {
    private static $instance = null;
    private $admin;
    private $public;
    
    private function __construct() {
        $this->init();
    }
    
    public static function get_instance() {
        if (null === self::$instance) {
            self::$instance = new self();
        }
        return self::$instance;
    }
    
    private function init() {
        add_action('init', array($this, 'load_textdomain'));
        
        if (is_admin()) {
            $this->admin = new Admin();
        } else {
            $this->public = new Public_Display();
        }
        
        // Common functionality
        add_action('wp_enqueue_scripts', array($this, 'enqueue_scripts'));
        add_action('admin_enqueue_scripts', array($this, 'admin_enqueue_scripts'));
        
        // Activation and deactivation hooks
        register_activation_hook(MY_PLUGIN_BASENAME, array($this, 'activate'));
        register_deactivation_hook(MY_PLUGIN_BASENAME, array($this, 'deactivate'));
    }
    
    public function load_textdomain() {
        load_plugin_textdomain(
            'my-classic-plugin',
            false,
            dirname(MY_PLUGIN_BASENAME) . '/languages/'
        );
    }
    
    public function activate() {
        // Create database tables, add default options, etc.
        $this->create_database_tables();
        $this->set_default_options();
        
        // Create custom capabilities if needed
        $this->add_capabilities();
        
        // Schedule cron events
        if (!wp_next_scheduled('my_plugin_daily_task')) {
            wp_schedule_event(time(), 'daily', 'my_plugin_daily_task');
        }
        
        // Flush rewrite rules if adding custom post types/endpoints
        flush_rewrite_rules();
    }
    
    public function deactivate() {
        // Clear scheduled hooks
        wp_clear_scheduled_hook('my_plugin_daily_task');
        
        // Flush rewrite rules
        flush_rewrite_rules();
    }
}
```

## Admin Interface

### Settings API Implementation

```php
<?php
namespace My_Plugin;

class Admin {
    public function __construct() {
        add_action('admin_menu', array($this, 'add_admin_menu'));
        add_action('admin_init', array($this, 'register_settings'));
    }
    
    public function add_admin_menu() {
        add_options_page(
            __('My Plugin Settings', 'my-classic-plugin'),
            __('My Plugin', 'my-classic-plugin'),
            'manage_options',
            'my-plugin-settings',
            array($this, 'admin_page_display')
        );
    }
    
    public function register_settings() {
        register_setting(
            'my_plugin_settings_group',
            'my_plugin_options',
            array($this, 'sanitize_settings')
        );
        
        add_settings_section(
            'my_plugin_general_section',
            __('General Settings', 'my-classic-plugin'),
            array($this, 'section_callback'),
            'my-plugin-settings'
        );
        
        add_settings_field(
            'api_key',
            __('API Key', 'my-classic-plugin'),
            array($this, 'api_key_callback'),
            'my-plugin-settings',
            'my_plugin_general_section'
        );
        
        add_settings_field(
            'enable_feature',
            __('Enable Feature', 'my-classic-plugin'),
            array($this, 'checkbox_callback'),
            'my-plugin-settings',
            'my_plugin_general_section',
            array('option_name' => 'enable_feature')
        );
    }
    
    public function sanitize_settings($input) {
        $sanitized = array();
        
        if (isset($input['api_key'])) {
            $sanitized['api_key'] = sanitize_text_field($input['api_key']);
        }
        
        if (isset($input['enable_feature'])) {
            $sanitized['enable_feature'] = (bool) $input['enable_feature'];
        }
        
        return $sanitized;
    }
    
    public function admin_page_display() {
        if (!current_user_can('manage_options')) {
            wp_die(__('You do not have sufficient permissions to access this page.', 'my-classic-plugin'));
        }
        
        include_once MY_PLUGIN_PATH . 'admin/partials/admin-display.php';
    }
}
```

### Meta Boxes

```php
<?php
namespace My_Plugin;

class Meta_Boxes {
    public function __construct() {
        add_action('add_meta_boxes', array($this, 'add_meta_boxes'));
        add_action('save_post', array($this, 'save_meta_box'));
    }
    
    public function add_meta_boxes() {
        add_meta_box(
            'my-plugin-meta-box',
            __('My Plugin Settings', 'my-classic-plugin'),
            array($this, 'meta_box_callback'),
            array('post', 'page'),
            'side',
            'default'
        );
    }
    
    public function meta_box_callback($post) {
        // Add nonce field for security
        wp_nonce_field('my_plugin_meta_box_nonce', 'my_plugin_meta_box_nonce');
        
        // Get current value
        $value = get_post_meta($post->ID, '_my_plugin_custom_field', true);
        
        include MY_PLUGIN_PATH . 'admin/partials/meta-box-display.php';
    }
    
    public function save_meta_box($post_id) {
        // Check if nonce is valid
        if (!isset($_POST['my_plugin_meta_box_nonce']) || 
            !wp_verify_nonce($_POST['my_plugin_meta_box_nonce'], 'my_plugin_meta_box_nonce')) {
            return;
        }
        
        // Check if user has permission
        if (!current_user_can('edit_post', $post_id)) {
            return;
        }
        
        // Check if this is an autosave
        if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
            return;
        }
        
        // Save the data
        if (isset($_POST['my_plugin_custom_field'])) {
            $value = sanitize_text_field($_POST['my_plugin_custom_field']);
            update_post_meta($post_id, '_my_plugin_custom_field', $value);
        }
    }
}
```

## Database Operations

### Custom Tables

```php
<?php
namespace My_Plugin;

class Database {
    private $table_name;
    
    public function __construct() {
        global $wpdb;
        $this->table_name = $wpdb->prefix . 'my_plugin_data';
    }
    
    public function create_tables() {
        global $wpdb;
        
        $charset_collate = $wpdb->get_charset_collate();
        
        $sql = "CREATE TABLE {$this->table_name} (
            id int(11) NOT NULL AUTO_INCREMENT,
            user_id int(11) NOT NULL,
            data_type varchar(50) NOT NULL,
            data_value longtext,
            created_at datetime DEFAULT CURRENT_TIMESTAMP,
            updated_at datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            KEY user_id (user_id),
            KEY data_type (data_type)
        ) $charset_collate;";
        
        require_once(ABSPATH . 'wp-admin/includes/upgrade.php');
        dbDelta($sql);
        
        // Store database version for future upgrades
        update_option('my_plugin_db_version', MY_PLUGIN_VERSION);
    }
    
    public function insert_data($user_id, $data_type, $data_value) {
        global $wpdb;
        
        return $wpdb->insert(
            $this->table_name,
            array(
                'user_id' => absint($user_id),
                'data_type' => sanitize_key($data_type),
                'data_value' => wp_json_encode($data_value)
            ),
            array('%d', '%s', '%s')
        );
    }
    
    public function get_user_data($user_id, $data_type = '') {
        global $wpdb;
        
        $where = $wpdb->prepare('WHERE user_id = %d', absint($user_id));
        
        if (!empty($data_type)) {
            $where .= $wpdb->prepare(' AND data_type = %s', sanitize_key($data_type));
        }
        
        $results = $wpdb->get_results(
            "SELECT * FROM {$this->table_name} {$where} ORDER BY created_at DESC"
        );
        
        // Decode JSON data
        foreach ($results as $result) {
            $result->data_value = json_decode($result->data_value, true);
        }
        
        return $results;
    }
}
```

## AJAX Implementation

### AJAX Handler Class

```php
<?php
namespace My_Plugin;

class Ajax {
    public function __construct() {
        add_action('wp_ajax_my_plugin_action', array($this, 'handle_ajax_request'));
        add_action('wp_ajax_nopriv_my_plugin_action', array($this, 'handle_ajax_request'));
    }
    
    public function handle_ajax_request() {
        // Verify nonce
        if (!wp_verify_nonce($_POST['nonce'], 'my_plugin_ajax_nonce')) {
            wp_die(__('Security check failed', 'my-classic-plugin'));
        }
        
        // Check user permissions if needed
        if (!current_user_can('manage_options')) {
            wp_die(__('Insufficient permissions', 'my-classic-plugin'));
        }
        
        // Process the request
        $action = sanitize_text_field($_POST['action_type']);
        $data = sanitize_text_field($_POST['data']);
        
        switch ($action) {
            case 'save_settings':
                $result = $this->save_settings($data);
                break;
            case 'fetch_data':
                $result = $this->fetch_data($data);
                break;
            default:
                $result = array('error' => 'Invalid action');
        }
        
        wp_send_json($result);
    }
    
    private function save_settings($data) {
        // Process and save settings
        $options = get_option('my_plugin_options', array());
        $options['ajax_setting'] = $data;
        update_option('my_plugin_options', $options);
        
        return array('success' => true, 'message' => __('Settings saved', 'my-classic-plugin'));
    }
}
```

### Frontend AJAX JavaScript

```javascript
// admin/js/ajax-handler.js
(function($) {
    'use strict';
    
    $(document).ready(function() {
        $('#my-plugin-save-button').on('click', function(e) {
            e.preventDefault();
            
            const button = $(this);
            const originalText = button.text();
            
            button.text('Saving...').prop('disabled', true);
            
            $.ajax({
                url: myPluginAjax.ajax_url,
                type: 'POST',
                dataType: 'json',
                data: {
                    action: 'my_plugin_action',
                    action_type: 'save_settings',
                    data: $('#my-plugin-setting').val(),
                    nonce: myPluginAjax.nonce
                },
                success: function(response) {
                    if (response.success) {
                        showNotice('success', response.message);
                    } else {
                        showNotice('error', response.error || 'An error occurred');
                    }
                },
                error: function() {
                    showNotice('error', 'AJAX request failed');
                },
                complete: function() {
                    button.text(originalText).prop('disabled', false);
                }
            });
        });
        
        function showNotice(type, message) {
            const notice = $('<div class="notice notice-' + type + ' is-dismissible"><p>' + message + '</p></div>');
            $('.wrap h1').after(notice);
            
            setTimeout(function() {
                notice.fadeOut();
            }, 3000);
        }
    });
})(jQuery);
```

## Cron Jobs

### Scheduled Tasks

```php
<?php
namespace My_Plugin;

class Cron {
    public function __construct() {
        add_action('my_plugin_daily_task', array($this, 'daily_cleanup'));
        add_action('my_plugin_weekly_report', array($this, 'send_weekly_report'));
    }
    
    public static function schedule_events() {
        if (!wp_next_scheduled('my_plugin_daily_task')) {
            wp_schedule_event(time(), 'daily', 'my_plugin_daily_task');
        }
        
        if (!wp_next_scheduled('my_plugin_weekly_report')) {
            wp_schedule_event(time(), 'weekly', 'my_plugin_weekly_report');
        }
    }
    
    public static function unschedule_events() {
        wp_clear_scheduled_hook('my_plugin_daily_task');
        wp_clear_scheduled_hook('my_plugin_weekly_report');
    }
    
    public function daily_cleanup() {
        global $wpdb;
        
        // Clean up old data (older than 30 days)
        $table_name = $wpdb->prefix . 'my_plugin_data';
        $wpdb->query($wpdb->prepare(
            "DELETE FROM {$table_name} WHERE created_at < DATE_SUB(NOW(), INTERVAL %d DAY)",
            30
        ));
        
        // Log the cleanup
        error_log('My Plugin: Daily cleanup completed');
    }
    
    public function send_weekly_report() {
        $admin_email = get_option('admin_email');
        $report_data = $this->generate_report_data();
        
        wp_mail(
            $admin_email,
            __('Weekly Plugin Report', 'my-classic-plugin'),
            $report_data,
            array('Content-Type: text/html; charset=UTF-8')
        );
    }
}
```

## Security Best Practices

### Input Sanitization and Output Escaping

```php
<?php
// Always sanitize input
$user_input = sanitize_text_field($_POST['user_input']);
$email = sanitize_email($_POST['email']);
$url = esc_url_raw($_POST['url']);
$integer = absint($_POST['number']);

// Always escape output
echo esc_html($user_data);
echo esc_url($url);
echo esc_attr($attribute_value);

// For complex data
$allowed_html = array(
    'a' => array(
        'href' => array(),
        'title' => array()
    ),
    'br' => array(),
    'em' => array(),
    'strong' => array()
);
echo wp_kses($user_content, $allowed_html);
```

### Nonce Verification

```php
<?php
// Generate nonce
wp_nonce_field('my_plugin_action', 'my_plugin_nonce');

// Verify nonce
if (!wp_verify_nonce($_POST['my_plugin_nonce'], 'my_plugin_action')) {
    wp_die(__('Security check failed', 'my-classic-plugin'));
}
```

### Capability Checks

```php
<?php
// Check user permissions
if (!current_user_can('manage_options')) {
    wp_die(__('You do not have sufficient permissions', 'my-classic-plugin'));
}

// Check specific post permissions
if (!current_user_can('edit_post', $post_id)) {
    return;
}
```

## Uninstall Cleanup

```php
<?php
// uninstall.php

// If uninstall not called from WordPress, then exit
if (!defined('WP_UNINSTALL_PLUGIN')) {
    exit;
}

// Delete options
delete_option('my_plugin_options');
delete_option('my_plugin_db_version');

// Delete transients
delete_transient('my_plugin_cache');

// Drop custom tables
global $wpdb;
$table_name = $wpdb->prefix . 'my_plugin_data';
$wpdb->query("DROP TABLE IF EXISTS {$table_name}");

// Remove custom capabilities
$role = get_role('administrator');
if ($role) {
    $role->remove_cap('my_plugin_capability');
}

// Clear scheduled hooks
wp_clear_scheduled_hook('my_plugin_daily_task');

// Remove user meta
$wpdb->delete($wpdb->usermeta, array('meta_key' => 'my_plugin_user_setting'));

// Remove post meta
$wpdb->delete($wpdb->postmeta, array('meta_key' => '_my_plugin_custom_field'));
```

## Testing

### Unit Tests with PHPUnit

```php
<?php
// tests/test-plugin.php

class Test_My_Plugin extends WP_UnitTestCase {
    private $plugin;
    
    public function setUp(): void {
        parent::setUp();
        $this->plugin = My_Plugin\Plugin::get_instance();
    }
    
    public function test_plugin_initialization() {
        $this->assertInstanceOf('My_Plugin\Plugin', $this->plugin);
    }
    
    public function test_database_operations() {
        $database = new My_Plugin\Database();
        
        // Test data insertion
        $result = $database->insert_data(1, 'test_type', array('key' => 'value'));
        $this->assertNotFalse($result);
        
        // Test data retrieval
        $data = $database->get_user_data(1, 'test_type');
        $this->assertNotEmpty($data);
        $this->assertEquals('value', $data[0]->data_value['key']);
    }
    
    public function test_settings_sanitization() {
        $admin = new My_Plugin\Admin();
        
        $input = array(
            'api_key' => '<script>alert("xss")</script>test',
            'enable_feature' => '1'
        );
        
        $sanitized = $admin->sanitize_settings($input);
        
        $this->assertEquals('alert("xss")test', $sanitized['api_key']);
        $this->assertTrue($sanitized['enable_feature']);
    }
}
```

## WordPress.org Plugin Directory

### Readme.txt Template

```
=== My Classic Plugin ===
Contributors: lightspeedwp
Tags: custom, functionality, admin
Requires at least: 5.0
Tested up to: 6.4
Requires PHP: 7.4
Stable tag: 1.0.0
License: GPL v3 or later
License URI: https://www.gnu.org/licenses/gpl-3.0.html

Short description of your plugin functionality.

== Description ==

Detailed description of what your plugin does and how it benefits users.

Key features include:
* Feature 1
* Feature 2  
* Feature 3

== Installation ==

1. Upload the plugin files to `/wp-content/plugins/my-classic-plugin/`
2. Activate the plugin through the 'Plugins' screen in WordPress
3. Use the Settings -> My Plugin screen to configure the plugin

== Frequently Asked Questions ==

= How do I configure the plugin? =
Go to Settings -> My Plugin to access the configuration options.

= Is this plugin compatible with multisite? =
Yes, this plugin supports WordPress multisite installations.

== Screenshots ==

1. Main settings page
2. Feature configuration screen

== Changelog ==

= 1.0.0 =
* Initial release

== Upgrade Notice ==

= 1.0.0 =
Initial release of My Classic Plugin.
```

## Performance Considerations

1. **Database Optimization**: Use proper indexing and efficient queries
2. **Caching**: Implement transients for expensive operations
3. **Asset Loading**: Load scripts/styles only when needed
4. **Object Caching**: Support object caching when available
5. **Query Optimization**: Minimize database queries

## Multisite Compatibility

```php
<?php
// Check if multisite
if (is_multisite()) {
    // Network-wide activation
    add_action('wp_initialize_site', array($this, 'new_site_setup'));
}

// Handle new site creation
public function new_site_setup($new_site) {
    switch_to_blog($new_site->blog_id);
    $this->create_database_tables();
    $this->set_default_options();
    restore_current_blog();
}
```

## Resources

- [Plugin Developer Handbook](https://developer.wordpress.org/plugins/)
- [WordPress Coding Standards](https://developer.wordpress.org/coding-standards/)
- [Settings API](https://developer.wordpress.org/plugins/settings/settings-api/)
- [AJAX in Plugins](https://developer.wordpress.org/plugins/javascript/ajax/)

---

*This template is part of the LightSpeedWP defaults repository, providing standardized configurations and guidelines for consistent development practices across all projects.*