/**
 * Stylelint Configuration for LightSpeedWP projects
 * 
 * This configuration extends WordPress CSS coding standards and includes
 * modern CSS best practices, SCSS support, and accessibility rules.
 */

module.exports = {
	extends: [
		'@wordpress/stylelint-config/scss',
	],
	rules: {
		// WordPress overrides
		'at-rule-empty-line-before': [
			'always',
			{
				except: ['blockless-after-same-name-blockless', 'first-nested'],
				ignore: ['after-comment'],
				ignoreAtRules: ['else'],
			},
		],
		
		// Modern CSS features
		'custom-property-empty-line-before': [
			'always',
			{
				except: ['after-custom-property', 'first-nested'],
				ignore: ['after-comment', 'inside-single-line-block'],
			},
		],
		
		// SCSS specific
		'scss/at-rule-no-unknown': true,
		'scss/dollar-variable-colon-space-after': 'always',
		'scss/dollar-variable-colon-space-before': 'never',
		'scss/dollar-variable-no-missing-interpolation': true,
		'scss/dollar-variable-pattern': '^[a-z][a-zA-Z0-9]*$',
		'scss/double-slash-comment-whitespace-inside': 'always',
		'scss/operator-no-newline-before': true,
		'scss/operator-no-unspaced': true,
		'scss/selector-no-redundant-nesting-selector': true,
		
		// Accessibility
		'a11y/media-prefers-reduced-motion': true,
		'a11y/no-outline-none': true,
		'a11y/selector-pseudo-class-focus': true,
		
		// Performance
		'no-duplicate-selectors': true,
		'no-empty-source': null,
		
		// Code quality
		'color-named': 'never',
		'font-family-name-quotes': 'always-where-recommended',
		'function-url-quotes': 'always',
		'selector-attribute-quotes': 'always',
		'string-quotes': 'single',
		
		// Consistency
		'declaration-colon-space-after': 'always',
		'declaration-colon-space-before': 'never',
		'declaration-block-semicolon-newline-after': 'always',
		'declaration-block-semicolon-space-before': 'never',
		'declaration-block-trailing-semicolon': 'always',
	},
	overrides: [
		{
			files: ['**/*.scss'],
			customSyntax: 'postcss-scss',
		},
	],
};