import type { UINodeT } from './ui/schema';

/**
 * Demo-mode data: what the app shows when no Supabase env is configured.
 * Lets anyone clone the repo, `npm run dev`, and see the Today queue and a
 * client room working before touching any backend. Keep these trees exemplary —
 * they double as the reference for what agents should emit.
 */

/** Shape the Today queue consumes — demo rows and DB rows both satisfy it. */
export interface QueueAction {
	id: string;
	kind: string;
	title: string;
	summary?: string | null;
	ui?: unknown;
}

export interface DemoAction extends QueueAction {
	summary: string;
	ui: UINodeT;
}

export const demoActions: DemoAction[] = [
	{
		id: 'demo-chase',
		kind: 'invoice.chase',
		title: 'Invoice #14 — Acme Studio — 12 days overdue',
		summary: 'Second nudge drafted, tone: friendly-but-firm.',
		ui: {
			type: 'stack',
			direction: 'vertical',
			gap: 'md',
			children: [
				{
					type: 'key_value',
					items: [
						{ key: 'Amount', value: '$3,200' },
						{ key: 'Sent', value: 'Jul 2 — 26 days ago' },
						{
							key: 'Last reply',
							value: '“processing it this week” — 9 days ago',
							provenance: 'we are processing it this week'
						}
					]
				},
				{
					type: 'provenance_quote',
					quote: 'Hi Maria — just a gentle follow-up on invoice #14, now a couple of weeks past due. Happy to resend it or help if it is stuck in accounting.',
					source: 'Drafted reply to maria@acme.studio'
				},
				{
					type: 'action_bar',
					actions: [
						{ id: 'approve', label: 'Send it', kind: 'approve', style: 'primary' },
						{ id: 'edit', label: 'Edit draft', kind: 'custom', style: 'ghost' },
						{ id: 'dismiss', label: 'Not now', kind: 'dismiss', style: 'ghost' }
					]
				}
			]
		}
	},
	{
		id: 'demo-intake',
		kind: 'intake.review',
		title: 'New brief from Nordwind — rebrand + site',
		summary: 'Extracted overnight from a forwarded email. Two things I could not infer.',
		ui: {
			type: 'stack',
			direction: 'vertical',
			gap: 'md',
			children: [
				{
					type: 'key_value',
					items: [
						{ key: 'Client', value: 'Nordwind Kaffee GmbH' },
						{ key: 'Scope', value: 'Brand identity + 5-page marketing site' },
						{ key: 'Deadline', value: 'Late September (trade fair)', provenance: 'ready before the Hamburg fair in September' },
						{ key: 'Budget', value: 'Not stated' }
					]
				},
				{
					type: 'choice_chips',
					id: 'bid-anchor',
					question: 'No budget mentioned — how should I draft the proposal?',
					multi: false,
					options: [
						{ value: 'usual', label: 'My usual rate', description: 'Price from your historical branding projects' },
						{ value: 'anchor-high', label: 'Anchor high', description: 'Trade-fair deadline suggests urgency premium' },
						{ value: 'ask', label: 'Ask them first', description: 'Send a budget question before proposing' }
					]
				},
				{
					type: 'action_bar',
					actions: [
						{ id: 'approve', label: 'Draft proposal', kind: 'approve', style: 'primary' },
						{ id: 'dismiss', label: 'Ignore lead', kind: 'dismiss', style: 'ghost' }
					]
				}
			]
		}
	}
];

export const demoRoom: { title: string; ui: UINodeT } = {
	title: 'Nordwind × Ana — project room',
	ui: {
		type: 'stack',
		direction: 'vertical',
		gap: 'lg',
		children: [
			{ type: 'text', variant: 'title', content: 'A few questions about your rebrand' },
			{
				type: 'text',
				variant: 'muted',
				content:
					'Thanks for the brief — most of it was clear. Before Ana puts a proposal together, four quick questions she could not answer from your email.'
			},
			{
				type: 'card',
				title: '1 — Timing',
				children: [
					{
						type: 'choice_chips',
						id: 'deadline-hardness',
						question: 'Is the September fair a hard deadline for everything, or just the brand basics?',
						multi: false,
						options: [
							{ value: 'all', label: 'Everything by the fair' },
							{ value: 'brand-first', label: 'Brand first, site can follow' },
							{ value: 'flexible', label: 'Flexible' }
						]
					}
				]
			},
			{
				type: 'card',
				title: '2 — Scope',
				children: [
					{
						type: 'choice_chips',
						id: 'deliverables',
						question: 'Which of these do you already know you need?',
						multi: true,
						options: [
							{ value: 'logo', label: 'Logo & identity' },
							{ value: 'packaging', label: 'Packaging' },
							{ value: 'site', label: 'Website' },
							{ value: 'social', label: 'Social templates' }
						]
					}
				]
			},
			{
				type: 'text',
				variant: 'muted',
				content: 'Your answers go straight to Ana — she reviews everything before it becomes a proposal.'
			}
		]
	}
};
