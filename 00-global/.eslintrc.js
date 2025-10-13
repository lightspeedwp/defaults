/**
 * ESLint Configuration for LightSpeedWP projects
 * 
 * This configuration extends WordPress coding standards and includes
 * modern JavaScript best practices, accessibility, and React support.
 */

module.exports = {
	root: true,
	env: {
		browser: true,
		es6: true,
		node: true,
		jquery: true,
	},
	extends: [
		'@wordpress/eslint-config',
		'@wordpress/eslint-config/recommended',
	],
	parserOptions: {
		ecmaVersion: 2022,
		sourceType: 'module',
		ecmaFeatures: {
			jsx: true,
		},
	},
	settings: {
		react: {
			version: 'detect',
		},
	},
	rules: {
		// WordPress specific overrides
		'@wordpress/no-unsafe-wp-apis': 'warn',
		'@wordpress/no-global-active-element': 'error',
		'@wordpress/no-global-get-selection': 'error',
		
		// Code quality
		'no-console': 'warn',
		'no-debugger': 'error',
		'no-unused-vars': 'error',
		'no-undef': 'error',
		
		// Best practices
		'prefer-const': 'error',
		'no-var': 'error',
		'object-shorthand': 'error',
		'prefer-arrow-callback': 'error',
		
		// Accessibility
		'jsx-a11y/no-onchange': 'off',
		
		// Import/Export
		'import/no-unresolved': 'off',
		'import/named': 'off',
	},
	overrides: [
		{
			files: ['**/*.test.js', '**/*.spec.js'],
			env: {
				jest: true,
			},
		},
		{
			files: ['webpack.config.js', 'gulpfile.js'],
			env: {
				node: true,
			},
		},
		{
			files: ['**/*.tsx', '**/*.ts'],
			parser: '@typescript-eslint/parser',
			extends: [
				'@wordpress/eslint-config',
				'@typescript-eslint/recommended',
			],
			rules: {
				'@typescript-eslint/no-unused-vars': 'error',
				'@typescript-eslint/explicit-function-return-type': 'off',
			},
		},
	],
};