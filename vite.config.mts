import dts from 'unplugin-dts/vite'
import { defineConfig } from 'vite'

export default defineConfig({
	plugins: [
		dts({
			bundleTypes: true,
			entryRoot: 'src',
			outDir: 'dist',
			tsconfigPath: './tsconfig.dts.json',
		}),
	],
	build: {
		lib: {
			entry: {
				core: 'src/core.mts',
				main: 'src/main.mts',
				state: 'src/state.mts',
			},
			formats: ['es'],
			fileName: (_format, entryName) => `${entryName}.mjs`,
		},
		rolldownOptions: {
			external: [
				'#as/core',
				'node:crypto',
				'node:fs/promises',
				'node:path',
				'node:url',
			],
		},
		sourcemap: true,
		target: 'es2022',
	},
})