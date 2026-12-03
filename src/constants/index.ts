export const social = {
	// Twitter: 'https://twitter.com/ax___sh',
	'Dev.To': 'https://dev.to/axsh',
	LinkedIn: 'https://www.linkedin.com/in/axmin/'
	// Upwork: 'https://bit.ly/ax-sh-upwork',
} as const;
export type SocialType = keyof typeof social;
