<script lang="ts">
	import { page } from '$app/state';

	let { children } = $props();

	const tabs = [
		{ href: '/', label: 'Today' },
		{ href: '/work', label: 'Work' },
		{ href: '/money', label: 'Money' }
	];
</script>

<div class="shell">
	<header>
		<span class="wordmark">FreelanceOS</span>
		<nav>
			{#each tabs as tab (tab.href)}
				<a href={tab.href} class:active={page.url.pathname === tab.href}>{tab.label}</a>
			{/each}
		</nav>
	</header>
	<main>
		{@render children()}
	</main>
</div>

<style>
	.shell {
		max-width: 44rem;
		margin: 0 auto;
		padding: 0 1.25rem 4rem;
	}
	header {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		padding: 1.4rem 0 2rem;
	}
	.wordmark {
		font-weight: 650;
		letter-spacing: -0.02em;
		font-size: 0.95rem;
	}
	nav {
		display: flex;
		gap: 1.1rem;
	}
	nav a {
		text-decoration: none;
		font-size: 0.9rem;
		color: var(--fg-muted);
	}
	nav a.active {
		color: var(--fg);
		font-weight: 550;
	}
</style>
