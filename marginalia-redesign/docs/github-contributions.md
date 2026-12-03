# GitHub contribution calendar

The Projects heatmap and skyline use `src/githubContributions.json`, a locally saved snapshot of the public GitHub calendar at https://github.com/users/isharik/contributions.

Snapshot checked 3 December 2026: **737 contributions**, with 369 dated cells from 30 November 2025 through 3 December 2026. GitHub includes zero-valued padding before the rolling year. Every daily count comes from its matching GitHub tooltip; the total is validated against GitHub's heading.

The previous generated monthly distribution has been removed. The component receives the real daily count series and the snapshot's final local calendar date, keeping the grid, skyline heights, day labels, totals, and derived statistics aligned. The public profile link, sound controls, keyboard navigation, responsive grid, and Grid/Skyline toggle are unchanged. There is no live browser fetch or API-token requirement.

To refresh deliberately, run `node scripts/refresh-github-contributions.mjs` from the app directory. The script rejects missing tooltips, invalid values, duplicate dates, incomplete calendars, or a mismatch between daily counts and GitHub's reported total. Refreshing later may produce a different total as activity changes.
