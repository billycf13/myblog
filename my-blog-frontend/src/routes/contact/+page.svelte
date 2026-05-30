<svelte:head>
	<title>Contact | sys_admin_v1.0</title>
</svelte:head>

<main class="flex-grow pt-8 pb-16 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-gutter">
    <!-- Contact Form (Left Column) -->
    <div class="col-span-1 md:col-span-7 bg-surface-container-high/50 backdrop-blur-md border border-outline-variant p-8 rounded">
        <form class="space-y-6 flex flex-col">
            <div>
                <label class="font-code-sm text-code-sm text-on-surface-variant block mb-2" for="name">Name</label>
                <input class="w-full bg-surface-container-lowest border-b border-outline-variant text-on-surface font-body-md text-body-md px-4 py-3 focus:outline-none focus:ring-0 glow-input transition-all" id="name" name="name" placeholder="John Doe" type="text"/>
            </div>
            <div>
                <label class="font-code-sm text-code-sm text-on-surface-variant block mb-2" for="email">Email</label>
                <input class="w-full bg-surface-container-lowest border-b border-outline-variant text-on-surface font-body-md text-body-md px-4 py-3 focus:outline-none focus:ring-0 glow-input transition-all" id="email" name="email" placeholder="john@example.com" type="email"/>
            </div>
            <div>
                <label class="font-code-sm text-code-sm text-on-surface-variant block mb-2" for="message">Message</label>
                <textarea class="w-full bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md px-4 py-3 focus:outline-none focus:ring-0 glow-input transition-all resize-none" id="message" name="message" placeholder="Enter your message..." rows="4"></textarea>
            </div>
            <button class="self-end bg-primary-fixed-dim/20 text-primary-fixed-dim border border-primary-fixed-dim px-8 py-3 font-code-sm text-code-sm hover:bg-primary-fixed-dim/30 transition-colors shadow-[0_0_15px_rgba(0,220,229,0.3)]" type="submit">
                SEND_PACKET
            </button>
        </form>
    </div>

    <!-- Status & Socials (Right Column) -->
    <div class="col-span-1 md:col-span-5 flex flex-col gap-8">
        <!-- Status Indicator -->
        <div class="bg-surface-container-low border border-outline-variant p-6 rounded flex items-center gap-4">
            <div class="w-4 h-4 rounded-full bg-secondary-fixed-dim status-pulse"></div>
            <div>
                <p class="font-code-sm text-code-sm text-on-surface-variant uppercase tracking-wider">Status</p>
                <p class="font-body-lg text-body-lg text-secondary-fixed-dim">Available for collaboration</p>
            </div>
        </div>

        <!-- Social Links -->
        <div class="bg-surface-container-low border border-outline-variant p-6 rounded flex-grow">
            <p class="font-code-sm text-code-sm text-on-surface-variant uppercase tracking-wider mb-6">Connect</p>
            <div class="flex flex-col gap-4">
                <a class="flex items-center gap-4 p-4 border border-outline-variant hover:border-primary-fixed-dim hover:text-primary-fixed-dim transition-all group" href="#">
                    <span class="material-symbols-outlined text-3xl group-hover:shadow-[0_0_15px_rgba(0,220,229,0.3)] rounded-full transition-shadow" data-icon="code">code</span>
                    <span class="font-headline-md text-headline-md">GitHub</span>
                </a>
                <a class="flex items-center gap-4 p-4 border border-outline-variant hover:border-primary-fixed-dim hover:text-primary-fixed-dim transition-all group" href="#">
                    <span class="material-symbols-outlined text-3xl group-hover:shadow-[0_0_15px_rgba(0,220,229,0.3)] rounded-full transition-shadow" data-icon="work">work</span>
                    <span class="font-headline-md text-headline-md">LinkedIn</span>
                </a>
                <a class="flex items-center gap-4 p-4 border border-outline-variant hover:border-primary-fixed-dim hover:text-primary-fixed-dim transition-all group" href="#">
                    <span class="material-symbols-outlined text-3xl group-hover:shadow-[0_0_15px_rgba(0,220,229,0.3)] rounded-full transition-shadow" data-icon="send">send</span>
                    <span class="font-headline-md text-headline-md">Telegram</span>
                </a>
            </div>
        </div>
    </div>
</main>

<style>
    .glow-input:focus {
        box-shadow: 0 0 15px rgba(0, 245, 255, 0.3);
        border-color: #00f5ff;
    }
    @keyframes pulse-green {
        0% { box-shadow: 0 0 0 0 rgba(0, 230, 57, 0.7); }
        70% { box-shadow: 0 0 0 10px rgba(0, 230, 57, 0); }
        100% { box-shadow: 0 0 0 0 rgba(0, 230, 57, 0); }
    }
    .status-pulse {
        animation: pulse-green 2s infinite;
    }
</style>
