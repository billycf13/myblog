<script lang="ts">
	import { onMount } from 'svelte';
	
	// Typewriter Effect
	const roles = [
		"Server Infrastructure", 
		"DevOps & Docker", 
		"AI Automation", 
		"Full-Stack Developer"
	];
	
	let typewriterText = $state("");
	
	onMount(() => {
		let roleIndex = 0;
		let charIndex = 0;
		let isDeleting = false;
		let timeoutId: number;
		
		function type() {
			const currentRole = roles[roleIndex];
			
			if (isDeleting) {
				typewriterText = currentRole.substring(0, charIndex - 1);
				charIndex--;
			} else {
				typewriterText = currentRole.substring(0, charIndex + 1);
				charIndex++;
			}
			
			let typeSpeed = isDeleting ? 50 : 100;
			
			if (!isDeleting && charIndex === currentRole.length) {
				typeSpeed = 2000; // Pause at end of word
				isDeleting = true;
			} else if (isDeleting && charIndex === 0) {
				isDeleting = false;
				roleIndex = (roleIndex + 1) % roles.length;
				typeSpeed = 500; // Pause before typing next word
			}
			
			timeoutId = window.setTimeout(type, typeSpeed);
		}
		
		timeoutId = window.setTimeout(type, 1000);
		
		return () => clearTimeout(timeoutId);
	});
</script>

<main class="flex-grow grid-bg relative overflow-hidden flex flex-col justify-center items-center">
	<!-- Faint Glow Background Element -->
	<div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-fixed-dim/5 rounded-full blur-[100px] pointer-events-none"></div>
	<div class="relative z-10 w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-16 flex flex-col items-center text-center">
		
		<!-- Terminal Header -->
		<div class="w-full max-w-3xl bg-surface-container border border-outline-variant rounded shadow-lg overflow-hidden glow-pulse mb-12">
			<!-- Terminal Titlebar -->
			<div class="bg-surface-container-high px-4 py-2 border-b border-outline-variant flex items-center gap-2">
				<div class="w-3 h-3 rounded-full bg-error"></div>
				<div class="w-3 h-3 rounded-full bg-[#f1fa8c]"></div>
				<div class="w-3 h-3 rounded-full bg-secondary-fixed-dim"></div>
				<div class="ml-4 font-code-sm text-code-sm text-on-surface-variant opacity-70">bash - 80x24</div>
			</div>
			<!-- Terminal Content -->
			<div class="p-6 md:p-8 text-left">
				<h1 class="font-display-hero-mobile md:font-display-hero text-display-hero-mobile md:text-display-hero mb-4">
					<span class="text-secondary-fixed-dim">root@portfolio:~$</span> <br class="md:hidden"/><br> <span>BILLY CRISTIAN FAUJI</span>
				</h1>
				<div class="font-headline-lg text-headline-lg text-on-surface-variant min-h-[48px]">
					<span class="text-outline-variant">&gt; </span><span class="typing-cursor">{typewriterText}</span>
				</div>
			</div>
		</div>

		<!-- CTAs -->
		<div class="flex flex-col sm:flex-row gap-4 mb-16">
			<a class="px-8 py-3 bg-primary-fixed-dim/10 text-primary-fixed-dim border border-primary-fixed-dim rounded font-headline-md text-headline-md glow-pulse hover:bg-primary-fixed-dim/20 transition-all duration-300" href="/work">
				See My Work
			</a>
			<a class="px-8 py-3 border border-outline-variant text-on-surface rounded font-headline-md text-headline-md hover:border-primary-fixed-dim hover:text-primary-fixed-dim transition-all duration-300" href="/blog">
				Read Blog
			</a>
		</div>

		<!-- Floating Tech Stack Badges -->
		<div class="flex flex-wrap justify-center gap-3 max-w-2xl">
			<span class="px-3 py-1 bg-surface-container-high border border-outline-variant rounded font-code-sm text-code-sm text-on-surface">Linux</span>
			<span class="px-3 py-1 bg-surface-container-high border border-outline-variant rounded font-code-sm text-code-sm text-on-surface">Docker</span>
			<span class="px-3 py-1 bg-surface-container-high border border-outline-variant rounded font-code-sm text-code-sm text-on-surface">Proxmox</span>
			<span class="px-3 py-1 bg-surface-container-high border border-outline-variant rounded font-code-sm text-code-sm text-on-surface">MikroTik</span>
			<span class="px-3 py-1 bg-surface-container-high border border-outline-variant rounded font-code-sm text-code-sm text-on-surface">TypeScript</span>
			<span class="px-3 py-1 bg-surface-container-high border border-outline-variant rounded font-code-sm text-code-sm text-on-surface">Python</span>
			<span class="px-3 py-1 bg-surface-container-high border border-outline-variant rounded font-code-sm text-code-sm text-on-surface">n8n</span>
		</div>
	</div>
</main>
