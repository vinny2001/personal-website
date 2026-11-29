import { paths } from 'config/paths';

/**
 * Copy for the homepage hero. The name itself comes from `config/site`; the
 * social links from `content/socials`.
 */

/** Line set above the name. */
export const heroGreeting = "Hi, I'm";

/**
 * Rotating tagline phrases for the typewriter. Screen readers get the whole
 * list at once; sighted visitors see each typed out in turn.
 */
export const heroPhrases = [
  'AI-Driven Full-Stack Engineer',
  'AI Agent Wrangler',
  'Cloud & Data Systems Builder',
  '2× AWS Certified',
];

/** Short intro paragraph under the name. */
export const heroBio =
  'I got my start customizing Android kernels in middle school, where code was a creative outlet long before it was a career. These days I build cloud-native systems and the AI agents that help ship them — and spend my off-hours hiking the White Mountains, playing guitar, and planning my next adventure.';

/** Primary call to action under the intro (the address itself is never published). */
export const heroCta = { label: 'Get in touch', to: paths.contact };
