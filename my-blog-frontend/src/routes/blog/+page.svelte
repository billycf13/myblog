<svelte:head>
	<title>Blog - sys_admin</title>
</svelte:head>

<main class="flex-grow pt-8 pb-margin-desktop px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
    <!-- Header / Terminal Intro -->
    <header class="mb-12">
        <p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            Documenting infrastructure builds, homelab experiments, and late-night debugging sessions.
        </p>
    </header>

    <!-- Featured Post (Bento/Glassmorphism) -->
    <section class="mb-16">
        <div class="glass-card rounded-lg overflow-hidden flex flex-col md:flex-row group glow-hover transition-all duration-300 cursor-pointer">
            <div class="md:w-1/2 min-h-[250px] relative">
                <img alt="Server rack" class="absolute inset-0 w-full h-full object-cover mix-blend-luminosity opacity-70 group-hover:opacity-100 transition-opacity duration-500" src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800"/>
                <div class="absolute inset-0 bg-gradient-to-t from-background to-transparent md:bg-gradient-to-r md:from-transparent md:to-background"></div>
            </div>
            <div class="p-8 md:w-1/2 flex flex-col justify-center">
                <div class="flex items-center gap-4 mb-4 font-code-sm text-code-sm text-on-surface-variant">
                    <span class="bg-surface-container-high px-2 py-1 rounded text-primary-fixed-dim border border-outline-variant">FEATURED</span>
                    <span class="flex items-center gap-1"><span class="material-symbols-outlined text-[16px]">calendar_today</span> Jan 15, 2024</span>
                    <span class="flex items-center gap-1"><span class="material-symbols-outlined text-[16px]">schedule</span> 12 min read</span>
                </div>
                <h2 class="font-headline-lg text-headline-lg text-on-background mb-4 group-hover:text-primary-fixed-dim transition-colors">
                    The Ultimate Guide to Proxmox + Docker
                </h2>
                <p class="font-body-lg text-body-lg text-on-surface-variant mb-6 line-clamp-3">
                    A comprehensive deep dive into setting up a resilient homelab cluster. Covering LXC containers, Docker Swarm integration, and automated deployments using Ansible.
                </p>
                <div class="flex flex-wrap gap-2 mt-auto">
                    <span class="font-label-caps text-label-caps px-3 py-1 rounded border border-outline-variant text-on-surface-variant">INFRASTRUCTURE</span>
                    <span class="font-label-caps text-label-caps px-3 py-1 rounded border border-outline-variant text-on-surface-variant">DOCKER</span>
                    <span class="font-label-caps text-label-caps px-3 py-1 rounded border border-outline-variant text-on-surface-variant">PROXMOX</span>
                </div>
            </div>
        </div>
    </section>

    <!-- Tag Filter Bar -->
    <section class="mb-12 flex flex-wrap gap-4 border-y border-outline-variant py-4 bg-surface-container-lowest/50">
        <button class="font-code-sm text-code-sm px-4 py-2 bg-primary-fixed-dim/10 text-primary-fixed-dim border border-primary-fixed-dim rounded shadow-[0_0_10px_rgba(0,220,229,0.2)] hover:bg-primary-fixed-dim/20 transition-colors">All Logs</button>
        <button class="font-code-sm text-code-sm px-4 py-2 text-on-surface-variant border border-outline-variant rounded hover:border-primary-fixed-dim hover:text-primary-fixed-dim transition-colors">Linux</button>
        <button class="font-code-sm text-code-sm px-4 py-2 text-on-surface-variant border border-outline-variant rounded hover:border-primary-fixed-dim hover:text-primary-fixed-dim transition-colors">Docker</button>
        <button class="font-code-sm text-code-sm px-4 py-2 text-on-surface-variant border border-outline-variant rounded hover:border-primary-fixed-dim hover:text-primary-fixed-dim transition-colors">Networking</button>
        <button class="font-code-sm text-code-sm px-4 py-2 text-on-surface-variant border border-outline-variant rounded hover:border-primary-fixed-dim hover:text-primary-fixed-dim transition-colors">AI / ML</button>
    </section>

    <!-- Blog Grid -->
    <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
        <!-- Card 1 -->
        <article class="glass-card rounded-lg p-6 flex flex-col group glow-hover transition-all duration-300 cursor-pointer">
            <div class="flex justify-between items-start mb-4">
                <span class="font-code-sm text-code-sm text-secondary-fixed-dim bg-surface-container-high px-2 py-1 rounded border border-outline-variant">[ 2024-01-12 ]</span>
                <span class="font-code-sm text-code-sm text-on-surface-variant flex items-center gap-1"><span class="material-symbols-outlined text-[16px]">schedule</span> 5 min</span>
            </div>
            <h3 class="font-headline-md text-headline-md text-on-background mb-3 group-hover:text-primary-fixed-dim transition-colors">
                Automating Reverse Proxies with Traefik
            </h3>
            <p class="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow line-clamp-3">
                Why I moved away from Nginx Proxy Manager and fully embraced Traefik for dynamic routing in my Docker environment. Configuration snippets included.
            </p>
            <div class="flex flex-wrap gap-2">
                <span class="font-label-caps text-label-caps px-2 py-1 rounded border border-outline-variant text-on-surface-variant">NETWORKING</span>
                <span class="font-label-caps text-label-caps px-2 py-1 rounded border border-outline-variant text-on-surface-variant">DOCKER</span>
            </div>
        </article>

        <!-- Card 2 -->
        <article class="glass-card rounded-lg p-6 flex flex-col group glow-hover transition-all duration-300 cursor-pointer">
            <div class="flex justify-between items-start mb-4">
                <span class="font-code-sm text-code-sm text-secondary-fixed-dim bg-surface-container-high px-2 py-1 rounded border border-outline-variant">[ 2024-01-05 ]</span>
                <span class="font-code-sm text-code-sm text-on-surface-variant flex items-center gap-1"><span class="material-symbols-outlined text-[16px]">schedule</span> 8 min</span>
            </div>
            <h3 class="font-headline-md text-headline-md text-on-background mb-3 group-hover:text-primary-fixed-dim transition-colors">
                Deploying Local LLMs on Consumer Hardware
            </h3>
            <p class="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow line-clamp-3">
                A walkthrough of running Ollama and Open WebUI on a single RTX 3090. Managing VRAM, optimizing prompts, and securing the endpoint.
            </p>
            <div class="flex flex-wrap gap-2">
                <span class="font-label-caps text-label-caps px-2 py-1 rounded border border-outline-variant text-on-surface-variant">AI</span>
                <span class="font-label-caps text-label-caps px-2 py-1 rounded border border-outline-variant text-on-surface-variant">LINUX</span>
            </div>
        </article>

        <!-- Card 3 -->
        <article class="glass-card rounded-lg p-6 flex flex-col group glow-hover transition-all duration-300 cursor-pointer">
            <div class="flex justify-between items-start mb-4">
                <span class="font-code-sm text-code-sm text-secondary-fixed-dim bg-surface-container-high px-2 py-1 rounded border border-outline-variant">[ 2023-12-28 ]</span>
                <span class="font-code-sm text-code-sm text-on-surface-variant flex items-center gap-1"><span class="material-symbols-outlined text-[16px]">schedule</span> 6 min</span>
            </div>
            <h3 class="font-headline-md text-headline-md text-on-background mb-3 group-hover:text-primary-fixed-dim transition-colors">
                VLANs for IoT Isolation: Ubiquiti Setup
            </h3>
            <p class="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow line-clamp-3">
                Securing the home network by isolating smart devices. A practical guide to configuring VLANs and firewall rules on UniFi equipment.
            </p>
            <div class="flex flex-wrap gap-2">
                <span class="font-label-caps text-label-caps px-2 py-1 rounded border border-outline-variant text-on-surface-variant">NETWORKING</span>
                <span class="font-label-caps text-label-caps px-2 py-1 rounded border border-outline-variant text-on-surface-variant">SECURITY</span>
            </div>
        </article>

        <!-- Card 4 -->
        <article class="glass-card rounded-lg p-6 flex flex-col group glow-hover transition-all duration-300 cursor-pointer">
            <div class="flex justify-between items-start mb-4">
                <span class="font-code-sm text-code-sm text-secondary-fixed-dim bg-surface-container-high px-2 py-1 rounded border border-outline-variant">[ 2023-12-15 ]</span>
                <span class="font-code-sm text-code-sm text-on-surface-variant flex items-center gap-1"><span class="material-symbols-outlined text-[16px]">schedule</span> 10 min</span>
            </div>
            <h3 class="font-headline-md text-headline-md text-on-background mb-3 group-hover:text-primary-fixed-dim transition-colors">
                The Perfect ZFS Pool Topology
            </h3>
            <p class="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow line-clamp-3">
                Mirrors vs. RAIDZ. Analyzing performance metrics and calculating optimal record sizes for different workloads on TrueNAS Scale.
            </p>
            <div class="flex flex-wrap gap-2">
                <span class="font-label-caps text-label-caps px-2 py-1 rounded border border-outline-variant text-on-surface-variant">STORAGE</span>
                <span class="font-label-caps text-label-caps px-2 py-1 rounded border border-outline-variant text-on-surface-variant">LINUX</span>
            </div>
        </article>
    </section>

    <!-- Load More Button -->
    <div class="mt-16 flex justify-center">
        <button class="glass-card px-8 py-3 font-headline-md text-headline-md text-primary-fixed-dim hover:text-primary-fixed-dim flex items-center gap-2 glow-hover">
            <span class="material-symbols-outlined" data-icon="sync">sync</span>
            Fetch Older Logs
        </button>
    </div>
</main>

<style>
    .glass-card {
        background-color: rgba(22, 27, 34, 0.7);
        backdrop-filter: blur(12px);
        border: 1px solid var(--color-outline-variant);
    }
    .glow-hover:hover {
        box-shadow: 0 0 15px rgba(0, 220, 229, 0.3);
        border-color: var(--color-primary-fixed-dim);
    }
    .terminal-prompt::before {
        content: "user@portfolio:~$ ";
        color: var(--color-secondary-fixed-dim);
    }
</style>
