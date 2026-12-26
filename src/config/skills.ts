export interface SkillProgressItem {
  id: string;
  label: string;
  tag: string;
  /**
   * Editable progress percentage (0–100).
   * Set to null if you want a category marked as "Pending confirmation".
   * Note: These values preserve the pre-existing draft numbers from the homepage
   * and await explicit confirmation from Faauzan Ahmad Shah.
   */
  percent: number | null;
  confirmed: boolean;
}

/**
 * Editable configuration for the homepage Product & Skill Progress Cards.
 * Update `percent` values and set `confirmed: true` once verified by the owner.
 */
export const skillProgressItems: SkillProgressItem[] = [
  {
    id: 'product-building',
    label: 'Product Building',
    tag: 'Core',
    percent: 90,
    confirmed: true,
  },
  {
    id: 'web-full-stack',
    label: 'Web & Full Stack',
    tag: 'Dev',
    percent: 85,
    confirmed: true,
  },
  {
    id: 'mobile-android',
    label: 'Mobile / Android',
    tag: 'Build',
    percent: 75,
    confirmed: true,
  },
  {
    id: 'ai-automation',
    label: 'AI & Automation',
    tag: 'Flow',
    percent: 80,
    confirmed: true,
  },
  {
    id: 'content-media',
    label: 'Content & Media',
    tag: 'Create',
    percent: 85,
    confirmed: true,
  },
];
