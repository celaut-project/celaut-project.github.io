<script>
	/*
	 * The two pieces of software: Nodo runs services, Superapp uses them.
	 *
	 * They are one panel in two halves and not two cards, because the
	 * relation between them is the point. The drawing crosses the seam:
	 * a payment goes from the phone to the node, and the service comes
	 * back. It uses the shapes of the scenes above (a circle is a node,
	 * a sealed box is a service), so the reader already knows them.
	 *
	 * Words come from `home.implementations` in the dictionaries. The
	 * URLs and drawings are structure, so they stay here and pair by
	 * index. The drawings hold no text, so nothing in them needs a
	 * translation, and a right-to-left page can mirror them.
	 */
	import { t, href } from '$lib/i18n/index.js';

	const repos = [
		'https://github.com/celaut-project/nodo',
		'https://github.com/celaut-project/superapp'
	];

	// Every Superapp release is a pre-release, so `/releases/latest` is a 404.
	$: actions = [
		{ url: $href('/install'), external: false },
		{ url: `${repos[1]}/releases`, external: true }
	];
</script>

<div class="block">
	<p class="eyebrow">{$t('home.implementations.eyebrow')}</p>
	<h2>{$t('home.implementations.heading')}</h2>
	<p class="block-intro">{@html $t('home.implementations.intro')}</p>

	<div class="pair">
		{#each $t('home.implementations.items') as impl, i}
			<article class="half">
				<!-- Both drawings share one viewBox height and the same two
				     line positions, so the lines meet at the seam. Each line
				     is a multiple of the dash (12) long, so the dots do too. -->
				{#if i === 0}
					<svg class="art" viewBox="0 0 520 210" fill="none" aria-hidden="true">
						<g class="peer-links">
							<path d="M276 105 158 48M276 105 104 112M276 105 172 172M158 48 104 112 172 172" />
						</g>
						<g class="peers">
							<circle cx="158" cy="48" r="11" />
							<circle cx="104" cy="112" r="14" />
							<circle cx="172" cy="172" r="9" />
						</g>
						<g class="wire">
							<path class="pay" d="M520 95H340" />
							<path class="serve" d="M340 115H520" />
						</g>
						<circle class="node" cx="276" cy="105" r="64" />
						<g class="service">
							<rect x="242" y="73" width="30" height="24" rx="5" />
							<rect x="280" y="73" width="30" height="24" rx="5" />
							<rect class="lit" x="242" y="105" width="68" height="32" rx="6" />
							<path d="M254 121h44" />
						</g>
					</svg>
				{:else}
					<svg class="art" viewBox="0 0 520 210" fill="none" aria-hidden="true">
						<g class="wire">
							<path class="pay" d="M288 95H0" />
							<path class="serve" d="M0 115H288" />
						</g>
						<rect class="phone" x="288" y="12" width="104" height="186" rx="18" />
						<path class="phone-mark" d="M328 24h24" />
						<g class="bubbles">
							<rect x="300" y="42" width="54" height="18" rx="9" />
							<rect class="mine" x="328" y="67" width="52" height="18" rx="9" />
						</g>
						<g class="service">
							<rect class="lit" x="300" y="95" width="80" height="58" rx="8" />
							<path d="M312 114h56M312 126h38" />
						</g>
						<rect class="field" x="300" y="166" width="80" height="16" rx="8" />
					</svg>
				{/if}

				<div class="copy">
					<div class="head">
						<h3>{impl.name}</h3>
						<span class="stage">{impl.stage}</span>
					</div>
					<p class="role">{impl.role}</p>
					<p class="body">{@html impl.body}</p>
					<ul class="points">
						{#each impl.features as feature}
							<li>{@html feature}</li>
						{/each}
					</ul>
					<div class="foot">
						<p class="platforms">{impl.platforms}</p>
						<div class="actions">
							<a
								class="btn btn-primary"
								href={actions[i].url}
								target={actions[i].external ? '_blank' : undefined}
								rel={actions[i].external ? 'noopener noreferrer' : undefined}
							>
								{impl.cta}
							</a>
							<a class="btn" href={repos[i]} target="_blank" rel="noopener noreferrer">
								{$t('common.viewOnGitHub')}
							</a>
						</div>
					</div>
				</div>
			</article>
		{/each}

		<p class="together">{$t('home.implementations.link')}</p>
	</div>
</div>

<style>
	/* The halves have no gap, so the lines
	   of the drawing run through the seam. */
	.pair {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		overflow: hidden;
		background-color: var(--surface-raised);
		border: 1px solid var(--border);
		border-top: 3px solid var(--accent);
		border-radius: 12px;
		box-shadow: var(--shadow-sm);
	}

	.half {
		display: flex;
		flex-direction: column;
		min-width: 0;
	}

	/* ---------- The drawing ---------- */

	.art {
		display: block;
		width: 100%;
		height: auto;
		background: var(--surface-alt);
		border-bottom: 1px solid var(--border);
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	:global([dir='rtl']) .art {
		transform: scaleX(-1);
	}

	.peer-links {
		stroke: var(--viz-link);
		stroke-width: 1.5;
	}

	.peers circle,
	.node {
		fill: var(--surface-alt);
		stroke: var(--viz-node);
	}

	.service rect {
		stroke: var(--viz-node);
		stroke-width: 1.5;
	}

	/* The one service that is on both sides of the seam. */
	.service .lit {
		fill: var(--viz-node);
		stroke: none;
	}

	.service path {
		stroke: var(--surface-alt);
		stroke-width: 3;
	}

	.phone {
		fill: var(--surface-raised);
		stroke: var(--on-surface-muted);
	}

	.phone-mark {
		stroke: var(--border-strong);
		stroke-width: 3;
	}

	.bubbles rect {
		fill: var(--border);
	}

	.bubbles .mine {
		fill: var(--viz-warm);
	}

	.field {
		stroke: var(--border-strong);
		stroke-width: 1.5;
	}

	.wire path {
		stroke-dasharray: 2 10;
		stroke-width: 3;
		animation: flow 1.4s linear infinite;
	}

	.pay {
		stroke: var(--viz-warm);
	}

	.serve {
		stroke: var(--viz-node);
	}

	/* Each path is drawn in its direction of travel, so one keyframe
	   moves both. */
	@keyframes flow {
		to {
			stroke-dashoffset: -24;
		}
	}

	/* ---------- The words ---------- */

	.copy {
		display: flex;
		flex-direction: column;
		flex: 1;
		padding: 28px clamp(20px, 3vw, 32px) 30px;
	}

	.half + .half .copy {
		border-inline-start: 1px solid var(--border);
	}

	.head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
	}

	.head h3 {
		margin: 0;
		font-family: var(--font-heading);
		font-size: 1.7rem;
		line-height: 1.2;
		color: var(--on-surface);
	}

	.stage {
		padding: 3px 10px;
		border: 1px solid var(--accent);
		border-radius: 999px;
		background: var(--accent-soft);
		color: var(--accent-text);
		font-size: 0.68rem;
		font-weight: 700;
		letter-spacing: 0.14em;
		text-transform: uppercase;
	}

	.role {
		margin: 4px 0 0;
		font-weight: 700;
		color: var(--accent-text);
	}

	.body {
		margin: 14px 0 0;
		line-height: 1.65;
		color: var(--on-surface-muted);
	}

	.copy .points {
		margin: 18px 0 0;
	}

	.body :global(a),
	.points :global(a) {
		color: var(--accent-text);
		text-decoration: underline;
	}

	/* On the bottom edge, so the two halves line up their last rows. */
	.foot {
		margin-top: auto;
		padding-top: 24px;
	}

	.platforms {
		margin: 0;
		font-size: 0.86rem;
		color: var(--on-surface-subtle);
	}

	.foot .actions {
		padding-top: 14px;
	}

	.together {
		grid-column: 1 / -1;
		margin: 0;
		padding: 18px clamp(20px, 3vw, 32px);
		border-top: 1px solid var(--border);
		background: var(--surface-alt);
		text-align: center;
		text-wrap: balance;
		line-height: 1.6;
		color: var(--on-surface);
	}

	/* Narrow halves: tighter buttons, so each pair stays on one line. */
	@media (min-width: 761px) and (max-width: 900px) {
		.foot .actions {
			gap: 8px;
		}

		.foot .btn {
			padding-inline: 12px;
		}
	}

	/* Stacked, there is no seam to cross: the lines would end at the
	   edge of the panel, so they go. */
	@media (max-width: 760px) {
		.pair {
			grid-template-columns: minmax(0, 1fr);
		}

		.half + .half {
			border-top: 1px solid var(--border);
		}

		.half + .half .copy {
			border-inline-start: 0;
		}

		.wire {
			display: none;
		}

		/* Without the lines, each drawing sits in the middle. */
		.half:first-child .art > * {
			transform: translateX(45px);
		}

		.half + .half .art > * {
			transform: translateX(-80px);
		}
	}
</style>
