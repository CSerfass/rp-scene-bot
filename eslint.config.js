const js = require('@eslint/js');

module.exports = [
	js.configs.recommended,
	{
		languageOptions: {
			ecmaVersion: 'latest',
		},
		rules: {
			'max-nested-callbacks': ['error', { max: 4 }],
			'no-console': 'off',
			'no-undef': 'off',
			'prefer-const': 'error',
			quotes: ['error', 'single'],
			semi: ['error', 'always'],
		},
	},
];