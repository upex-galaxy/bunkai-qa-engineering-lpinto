/**
 * @fileoverview PROJECT-OWNED — `bun sync` never overwrites this file.
 *
 * `eslint.config.base.js` is the synced half: the shared options and the
 * `cli/` import-closure block that guards the updater's self-update. Override
 * anything here.
 *
 * `ignores` and `rules` are arrays/objects, so an override REPLACES rather than
 * merges: spread the base value first or you silently drop what upstream added.
 *
 * Extra project-only config blocks go after `CLI_IMPORT_CLOSURE` in the
 * `antfu()` call — later blocks win.
 */
import antfu from '@antfu/eslint-config';

import { BASE_ESLINT_OPTIONS, CLI_IMPORT_CLOSURE, KATA_IMPORT_ALIASES, KATA_PLAYWRIGHT, KATA_RULES, KATA_SHAPE } from './eslint.config.base.js';

export default antfu(
  {
    ...BASE_ESLINT_OPTIONS,

    // Project-only ignores, appended so every pattern upstream adds to the
    // base keeps flowing through. `.claude/skills` is a junction to
    // `.agents/skills`, so both spellings stay in scope for eslint.
    ignores: [
      ...BASE_ESLINT_OPTIONS.ignores,
      // Skill templates — copied to target repos at install time, not linted here
      '.claude/skills/*/templates/**',
      // Committed QA-specific skills are markdown + JSON only; mixing upstream
      // skill code with this ESLint config causes false positives.
      '.claude/skills/**',
      // Generated architecture reports (HTML with third-party runtime scripts)
      '.context/reports/**',
    ],
  },
  CLI_IMPORT_CLOSURE,
  KATA_IMPORT_ALIASES,
  KATA_RULES,
  KATA_SHAPE,
  KATA_PLAYWRIGHT,
);
