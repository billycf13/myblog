<svelte:head>
	<title>About - whoami</title>
</svelte:head>

<main class="flex-grow max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop w-full py-12">
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        <!-- Bio Section -->
        <div class="lg:col-span-7 space-y-8">
            <div class="glass-panel p-8 rounded">
                <p class="font-body-lg text-body-lg text-on-surface mb-6 leading-relaxed">
                    I build, break, and secure infrastructure. My focus lies at the intersection of robust system administration and modern DevOps practices. I specialize in crafting automated, resilient environments that scale predictably.
                </p>
                <p class="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    From bare-metal provisioning to complex container orchestration, I believe in Infrastructure as Code and the principle of least privilege. When I'm not configuring routing protocols or writing deployment scripts, I'm exploring the possibilities of AI agent integration within traditional operational workflows.
                </p>
            </div>

            <!-- Skills Bento Grid -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="glass-panel p-6 rounded">
                    <h3 class="font-headline-md text-headline-md text-secondary-fixed-dim mb-4">Infrastructure</h3>
                    <div class="flex flex-wrap gap-2">
                        <span class="px-3 py-1 bg-surface-bright text-on-surface font-code-sm text-code-sm rounded border border-outline-variant">Proxmox</span>
                        <span class="px-3 py-1 bg-surface-bright text-on-surface font-code-sm text-code-sm rounded border border-outline-variant">MikroTik</span>
                        <span class="px-3 py-1 bg-surface-bright text-on-surface font-code-sm text-code-sm rounded border border-outline-variant">Raspberry Pi</span>
                    </div>
                </div>
                <div class="glass-panel p-6 rounded">
                    <h3 class="font-headline-md text-headline-md text-primary-fixed-dim mb-4">DevOps</h3>
                    <div class="flex flex-wrap gap-2">
                        <span class="px-3 py-1 bg-surface-bright text-on-surface font-code-sm text-code-sm rounded border border-outline-variant">Docker</span>
                        <span class="px-3 py-1 bg-surface-bright text-on-surface font-code-sm text-code-sm rounded border border-outline-variant">CI/CD</span>
                        <span class="px-3 py-1 bg-surface-bright text-on-surface font-code-sm text-code-sm rounded border border-outline-variant">Linux</span>
                    </div>
                </div>
                <div class="glass-panel p-6 rounded">
                    <h3 class="font-headline-md text-headline-md text-tertiary-fixed-dim mb-4">Programming</h3>
                    <div class="flex flex-wrap gap-2">
                        <span class="px-3 py-1 bg-surface-bright text-on-surface font-code-sm text-code-sm rounded border border-outline-variant">TypeScript</span>
                        <span class="px-3 py-1 bg-surface-bright text-on-surface font-code-sm text-code-sm rounded border border-outline-variant">Python</span>
                        <span class="px-3 py-1 bg-surface-bright text-on-surface font-code-sm text-code-sm rounded border border-outline-variant">Web Scraping</span>
                    </div>
                </div>
                <div class="glass-panel p-6 rounded">
                    <h3 class="font-headline-md text-headline-md text-error mb-4">Automation</h3>
                    <div class="flex flex-wrap gap-2">
                        <span class="px-3 py-1 bg-surface-bright text-on-surface font-code-sm text-code-sm rounded border border-outline-variant">n8n</span>
                        <span class="px-3 py-1 bg-surface-bright text-on-surface font-code-sm text-code-sm rounded border border-outline-variant">AI Agents</span>
                        <span class="px-3 py-1 bg-surface-bright text-on-surface font-code-sm text-code-sm rounded border border-outline-variant">Python Scripts</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Experience Timeline -->
        <div class="lg:col-span-5">
            <div class="glass-panel p-8 rounded h-full">
                <h2 class="font-headline-lg text-headline-lg text-on-surface mb-8 border-b border-outline-variant pb-4">sys.log</h2>
                <div class="relative pl-6 space-y-8 before:content-[''] before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-px before:bg-outline-variant">
                    <!-- Timeline Item -->
                    <div class="relative">
                        <div class="absolute -left-[30px] top-1.5 w-3 h-3 rounded-full bg-secondary-fixed-dim terminal-glow"></div>
                        <div class="font-label-caps text-label-caps text-outline mb-1">2021 - PRESENT</div>
                        <h4 class="font-headline-md text-headline-md text-primary-fixed-dim">Senior Infrastructure Engineer</h4>
                        <p class="font-body-md text-body-md text-on-surface-variant mt-2">Architecting hybrid-cloud solutions and managing automated deployment pipelines for enterprise applications.</p>
                    </div>
                    
                    <!-- Timeline Item -->
                    <div class="relative">
                        <div class="absolute -left-[30px] top-1.5 w-3 h-3 rounded-full bg-surface-bright border border-outline-variant"></div>
                        <div class="font-label-caps text-label-caps text-outline mb-1">2018 - 2021</div>
                        <h4 class="font-headline-md text-headline-md text-on-surface">Systems Administrator</h4>
                        <p class="font-body-md text-body-md text-on-surface-variant mt-2">Maintained physical server racks, managed network routing, and implemented strict security protocols.</p>
                    </div>

                    <!-- Timeline Item -->
                    <div class="relative">
                        <div class="absolute -left-[30px] top-1.5 w-3 h-3 rounded-full bg-surface-bright border border-outline-variant"></div>
                        <div class="font-label-caps text-label-caps text-outline mb-1">2015 - 2018</div>
                        <h4 class="font-headline-md text-headline-md text-on-surface">Junior DevOps Tech</h4>
                        <p class="font-body-md text-body-md text-on-surface-variant mt-2">Started journey with bash scripting and containerizing legacy applications.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</main>

<style>
    .terminal-glow { box-shadow: 0 0 15px rgba(0, 220, 229, 0.3); }
    .glass-panel { background: rgba(22, 27, 34, 0.7); backdrop-filter: blur(12px); border: 1px solid #30363d; }
</style>
