# Archive entrance

Beyond the CV waits until 35% of its section enters the viewport, shows the supplied glitch-text animation reading “Loading your archive” for 2,600 ms, then reveals the introduction and cards with a stagger. It runs once per mounted page. Clicking the navigation link or scrolling into the section uses the same entrance. Navigation and opening interest rooms do not restart it; a full reload does.

The section uses the shared paper surface and dark dotted texture. Decorative registration marks and category symbols are hidden from assistive technology and never intercept input. The highlighted symbol follows the active card. The gaming room carries the same fine-line details, with compact variants on small screens.

The active loader is adapted from the supplied `loader-glitch-text.tsx` reference to the existing JavaScript/CSS setup. It uses the same medium intensity: two potentially scrambled characters every 150 ms, restored after 50–100 ms, two 2-second alternating clipped red/cyan layers, monospace type, and subtle scanlines. The exact clip-path/translation keyframes are preserved. A stable hidden measurement keeps the layout still, and only the unchanged label is exposed to screen readers.

Reduced motion displays the readable label without scrambling or displaced layers. Background tabs pause the effect. Animation frames, reset timers, and event listeners are cleaned up on unmount. Scrambling stops when the card reveal starts, leaving a stable label during the fade. The former spinner component remains unused; it is no longer imported or rendered by this entrance. Its original MIT attribution remains with its source files.

The original entrance was checked on localhost for timing, once-only navigation, reload restart, and responsive theme surfaces. The glitch replacement was checked with a production Vite build, an exact comparison of both keyframe sequences against the supplied attachment, and server-rendered assertions for the label, medium configuration, accessibility markup, and removal of the spinner SVG. Live browser verification of the replacement remains unavailable because the local browser sandbox cannot start.
