// @ts-check
import { defineConfig } from 'astro/config';
import mermaid from 'astro-mermaid';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://www.alexcwarren.com/godot-architecture-guide/',
	base: '/godot-architecture-guide',
	integrations: [
		mermaid({ autoTheme: true }),
		starlight({
			title: 'Home',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/withastro/starlight' }],
			sidebar: [
				{
					label: 'Volume I - Foundations',
					items: [
						{ slug: 'foundations/part-01' },
						{ slug: 'foundations/part-02' },
						{ slug: 'foundations/part-03' },
						{ slug: 'foundations/part-04' },
					],
				},
				{
					label: 'Volume II - Design Patterns',
					items: [
						{ slug: 'design-patterns/part-05' },
						{ slug: 'design-patterns/part-06' },
						{ slug: 'design-patterns/part-07' },
					],
				},
				{
					label: 'Volume III - Building Complete Games',
					items: [
						{ slug: 'building-games/part-08' },
						{ slug: 'building-games/part-09' },
						{ slug: 'building-games/part-10' },
					],
				},
				{
					label: 'Appendices',
					items: [
						{ slug: 'appendices/appendix-a' },
						{ slug: 'appendices/appendix-b' },
						{ slug: 'appendices/appendix-c' },
						{ slug: 'appendices/appendix-d' },
					],
				},
				{
					label: 'Starlight Guides',
					items: [
						// Each item here is one entry in the navigation menu.
						{ label: 'Example Guide', slug: 'guides/example' },
					],
				},
				{
					label: 'Starlight Reference',
					items: [{ autogenerate: { directory: 'reference' } }],
				},
			],
		}),
	],
});
