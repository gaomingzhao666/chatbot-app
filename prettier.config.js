// prettier.config.ts, .prettierrc.ts, prettier.config.mts, or .prettierrc.mts
/** @type {import('prettier').Config & import('prettier-plugin-tailwindcss').PluginOptions} */
export default {
	trailingComma: 'none',
	plugins: ['prettier-plugin-tailwindcss'],

	overrides: [
		{
			files: ['*.ts', '*.tsx', '*.js', '*.jsx'],
			options: {
				semi: false,
				singleQuote: true,
			},
		},
	],
}
