import dts from 'unplugin-dts/vite'
import { defineConfig } from 'vite'

export default defineConfig({
	plugins: [
		dts({
			bundleTypes: true,
			entryRoot: 'src',
			outDirs: 'dist',
			tsconfigPath: './tsconfig.dts.json',
		}),
	],
	build: {
		lib: {
			entry: {
				core: 'src/core.ts',
				main: 'src/main.ts',
				state: 'src/state.ts',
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