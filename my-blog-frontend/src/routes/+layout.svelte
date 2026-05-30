<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import { page } from '$app/stores';
	import { onMount } from 'svelte';

	let { children } = $props();
	
	let isDarkMode = $state(true);

	onMount(() => {
		const savedTheme = localStorage.getItem('theme');
		if (savedTheme) {
			isDarkMode = savedTheme === 'dark';
		} else {
			isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
		}
		updateTheme();
	});

	function toggleTheme() {
		isDarkMode = !isDarkMode;
		localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
		updateTheme();
	}

	function updateTheme() {
		if (isDarkMode) {
			document.documentElement.classList.add('dark');
			document.documentElement.classList.remove('light');
		} else {
			document.documentElement.classList.add('light');
			document.documentElement.classList.remove('dark');
		}
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>IT Engineer & Builder</title>
</svelte:head>

<!-- TopNavBar -->
<nav class="fixed top-0 w-full z-50 bg-background/70 backdrop-blur-xl border-b border-outline-variant bg-surface-container-lowest/80 transition-all duration-300 ease-in-out">
	<div class="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-2 max-w-container-max mx-auto">
		<div class="font-headline-md text-[20px] font-bold text-primary-fixed-dim tracking-tight">
			sys_admin_v1.0
		</div>
		<div class="hidden md:flex gap-gutter items-center">
			<a class="font-headline-md text-body-md transition-colors duration-200 {$page.url.pathname === '/' ? 'text-primary-fixed-dim border-b-2 border-primary-fixed-dim pb-1' : 'text-on-surface-variant hover:text-primary-fixed-dim hover:underline decoration-secondary-fixed-dim underline-offset-8'}" href="/">Home</a>
			<a class="font-headline-md text-body-md transition-colors duration-200 {$page.url.pathname.startsWith('/about') ? 'text-primary-fixed-dim border-b-2 border-primary-fixed-dim pb-1' : 'text-on-surface-variant hover:text-primary-fixed-dim hover:underline decoration-secondary-fixed-dim underline-offset-8'}" href="/about">About</a>
			<a class="font-headline-md text-body-md transition-colors duration-200 {$page.url.pathname.startsWith('/blog') ? 'text-primary-fixed-dim border-b-2 border-primary-fixed-dim pb-1' : 'text-on-surface-variant hover:text-primary-fixed-dim hover:underline decoration-secondary-fixed-dim underline-offset-8'}" href="/blog">Blog</a>
			<a class="font-headline-md text-body-md transition-colors duration-200 {$page.url.pathname.startsWith('/contact') ? 'text-primary-fixed-dim border-b-2 border-primary-fixed-dim pb-1' : 'text-on-surface-variant hover:text-primary-fixed-dim hover:underline decoration-secondary-fixed-dim underline-offset-8'}" href="/contact">Contact</a>
		</div>
		<div class="flex items-center gap-4">
			<button aria-label="Search" class="text-on-surface-variant hover:text-primary-fixed-dim transition-colors duration-200">
				<span class="material-symbols-outlined">search</span>
			</button>
			<button aria-label="Toggle Dark Mode" class="text-secondary-fixed-dim hover:text-primary-fixed-dim transition-colors duration-200" onclick={toggleTheme}>
				<span class="material-symbols-outlined">{isDarkMode ? 'dark_mode' : 'light_mode'}</span>
			</button>
		</div>
	</div>
</nav>

<!-- Main Content -->
<div class="pt-[64px] flex-grow flex flex-col">
	{@render children()}
</div>

<!-- Footer -->
<footer class="w-full py-4 mt-auto bg-surface-container-low border-t border-outline-variant">
	<div class="flex flex-col md:flex-row justify-between items-center px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto gap-gutter">
		<div class="font-body-md text-body-md text-on-surface-variant flex items-center gap-2">
			© 2024 sys_admin. Made with <span class="material-symbols-outlined text-secondary-fixed-dim text-sm">terminal</span>
		</div>
		<div class="font-label-caps text-label-caps text-primary">
			SYS_ADMIN_V1.0
		</div>
		<div class="flex gap-6">
			<a class="font-body-md text-body-md text-on-surface-variant hover:text-secondary-fixed-dim transition-colors scale-105 transition-transform" href="#">GitHub</a>
			<a class="font-body-md text-body-md text-on-surface-variant hover:text-secondary-fixed-dim transition-colors scale-105 transition-transform" href="#">LinkedIn</a>
			<a class="font-body-md text-body-md text-on-surface-variant hover:text-secondary-fixed-dim transition-colors scale-105 transition-transform" href="#">Telegram</a>
		</div>
	</div>
</footer>
