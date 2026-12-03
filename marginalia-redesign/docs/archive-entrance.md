# Archive entrance

Beyond the CV waits until 35% of its section enters the viewport, shows the spinning top and “Loading your archive” for 2,600 ms, then reveals the introduction and cards with a stagger. It runs once per mounted page. Navigation and opening interest rooms do not restart it; a full reload does.

The section uses the shared paper surface and dark dotted texture. Decorative registration marks and category symbols are hidden from assistive technology and never intercept input. The highlighted symbol follows the active card. The gaming room carries the same fine-line details, with compact variants on small screens.

The loader React API follows the supplied attachment. Drawings and motion are adapted from [Susegad UI](https://github.com/sarat-asymmetrica/susegad-ui), copyright 2026 Sarat Chandra Gnanamgari, Asymmetrica, under the MIT license included in `src/components/ui/loader-utils/LICENSE`.

The playful skin is a compact polished-silver metal top with narrow black accents, a tall stem, shallow rim, and tapered tip. A rim reflection completes a rotation every 240 ms, accompanied by a continuous highlight sweep. The body visibly leans from -7 to +7 degrees around its contact point in 450 ms, alternating smoothly for a 900 ms full sway; the shadow follows the same timing. The solid silhouette never flips edge-on. Its neutral grayscale material stays consistent in both themes, alongside a semibold handwritten “Loading your archive” label. The warm skin uses precomputed reference seed-7 geometry. Reduced motion leaves the drawing still and removes positional entrance motion. Offscreen or hidden-tab drawings pause; unmounting cancels their animations. Entrance duration remains 2,600 ms, once per page load.

Verification: production Vite build; localhost loading timing (2,589 ms remaining after observing the loading state), once-only return navigation, reload restart, light/dark surfaces, dark card shadows, narrow layout without horizontal overflow, and gaming next-game navigation.
