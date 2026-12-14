// pax-cream: the look of the CURRENT pax.family website (cream header, violet logo) — style only.
// The network's own look, that of the first pax.family website, is in paxfamily.
//
// This brand carries the `theme` and `logos` buckets and nothing else: no network name, description,
// organisation or links (`about` below only describes the brand itself in the admin's brand list).
// Compose it with the identity of the network's main brand instead of activating it on its own, e.g.
// as brandingComposition
//   {"theme": "pax-cream", "logos": "pax-cream"}
// over activeBranding "paxfamily". Activated alone, every other bucket falls back to the ocelot.social
// framework defaults.
//
// Paths are ROOT-relative to this folder; the build namespaces them to /branding/pax-cream/….
// CSS: framework tokens (colours, fonts) in assets/css/tokens.css, the Gantari font in
// assets/css/fonts.css, the violet header navigation for the cream header and the brand's own
// variables in assets/css/branding.css.
//
// PAX name, logos and colours belong to PAX Family gGmbH — ask before reusing them elsewhere.
import { defineBranding } from '@ocelot-social/branding'

export default defineBranding({
  // Only the brand's self-description, for the admin's brand list — not the network's identity.
  about: {
    description: 'pax-cream — the style of the current pax.family website (theme + logos only).',
    license: {
      logosReusable: false,
      colorsReusable: false,
      note: 'PAX name, logos and colours belong to PAX Family gGmbH — ask before reuse.',
    },
  },
  donation: {
    progressBarColorType: 'uni',
  },
  logos: {
    // Violet dove and "PAX" on transparent, as in the header of pax.family — without the year
    // ("2026") the site prints above "PAX", so the logo does not age with every festival.
    headerPath: 'assets/logo-header.png',
    headerMobilePath: 'assets/logo-header.png',
    headerWidth: '60px',
    // The orange circle with "PAX Welt Friedens Festival".
    signupPath: 'assets/logo-circle.png',
    welcomePath: 'assets/logo-circle.png',
    logoutPath: 'assets/logo-circle.png',
    passwordResetPath: 'assets/logo-circle.png',
  },
  assets: {
    // tokens.css last: framework tokens only. With ocelot.social 3.23 it moves to `tokens:` (checked
    // against the framework, folded into css by the build); 3.22 does not know that field and fails
    // its type-check on it.
    css: ['assets/css/fonts.css', 'assets/css/branding.css', 'assets/css/tokens.css'],
    favicon: 'assets/favicon.ico',
    // The square raster icon: apple-touch-icon (iOS home screen) + PWA install icon.
    icon: 'assets/icon.png',
  },
})
