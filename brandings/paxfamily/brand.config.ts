// paxfamily: the brand of paxfamily.social — the network of the PAX Family, around the PAX World Peace
// Festival. The network's active brand (OCELOT_ACTIVE_BRANDING=paxfamily): its style follows the
// first pax.family website (violet header, white dove), and it carries the identity and links. The
// style of the current website (cream header, violet logo) is the brand pax-cream.
//
// Authored in TypeScript against @ocelot-social/branding: `defineBranding` type-checks these
// overrides against the branding schema; a wrong key or type FAILS the build. Only values that
// differ from the framework defaults are set (sparse override).
//
// Paths are ROOT-relative to this folder; the build namespaces them to /branding/paxfamily/….
// CSS, applied at runtime (`assets.css`): framework tokens (colours, fonts) in assets/css/tokens.css,
// the Gantari font in assets/css/fonts.css, the header navigation rules in assets/css/branding.css.
//
// The site only publishes raster logos, so the logos here are PNG; vector originals from PAX would
// be sharper.
//
// NOT here: e-mails and support/organization links (SUPPORT_EMAIL / *_LINK) are ENV, see
// helmfile/environments/*.yaml.gotmpl.
import { defineBranding } from '@ocelot-social/branding'

export default defineBranding({
  about: {
    description:
      'paxfamily.social — the network of the PAX Family, around the PAX World Peace Festival.',
    license: {
      logosReusable: false,
      colorsReusable: false,
      note: 'PAX name, logos and colours belong to PAX Family gGmbH — ask before reuse.',
    },
  },
  metadata: {
    applicationName: 'PAX Family',
    applicationShortName: 'PAX Family',
    applicationDescription: 'PAX Family – das Netzwerk rund um das PAX Weltfriedensfestival',
    organizationName: 'PAX Family gGmbH',
    organizationJurisdiction: 'Germany',
  },
  donation: {
    progressBarColorType: 'uni',
  },
  logos: {
    // White dove and "PAX" on transparent — made for the violet header. Cropped from the old
    // pax.family text logo, without the "Welt Friedens Festival" lines, illegible at this size.
    headerPath: 'assets/logo-header.png',
    headerMobilePath: 'assets/logo-header.png',
    headerWidth: '60px',
    // The orange circle with "PAX Welt Friedens Festival", the main logo of pax.family.
    signupPath: 'assets/logo-circle.png',
    welcomePath: 'assets/logo-circle.png',
    logoutPath: 'assets/logo-circle.png',
    passwordResetPath: 'assets/logo-circle.png',
  },
  links: {
    // Ocelot has eight fixed footer slots and no free links, so slots without a page of their own here
    // are re-purposed for pages of pax.family and relabelled (footerIdent → `locales` below). Each
    // slot still shows up where the webapp uses it outside the footer:
    //   organization  → pax.family itself; also the logo link on login, registration, password reset.
    //   codeOfConduct → the Leitbild (PAX has no code of conduct for the network); footer only.
    //   support       → Presse; footer only (contact for errors comes from SUPPORT_LINK, ENV).
    //   donate        → Kooperationen; also the donation bar, which shows only if an admin enables
    //                   donations — pax.family has no donation page.
    //   faq           → pax.family/info, not in the footer; the help link of the post form.
    // Terms and data privacy are those of pax.family, which cover the network too.
    pages: {
      organization: {
        externalLink: { url: 'https://pax.family/', target: '_blank' },
        internalPage: { footerIdent: 'site.paxFamily' },
      },
      codeOfConduct: {
        externalLink: { url: 'https://pax.family/leitbild', target: '_blank' },
        internalPage: { footerIdent: 'site.paxMission' },
      },
      support: {
        externalLink: { url: 'https://pax.family/presse', target: '_blank' },
        internalPage: { footerIdent: 'site.paxPress' },
      },
      donate: {
        externalLink: { url: 'https://pax.family/kooperationen', target: '_blank' },
        internalPage: { footerIdent: 'site.paxCooperations' },
      },
      faq: { externalLink: { url: 'https://pax.family/info', target: '_blank' } },
      termsAndConditions: { externalLink: { url: 'https://pax.family/agb', target: '_blank' } },
      dataPrivacy: { externalLink: { url: 'https://pax.family/datenschutz', target: '_blank' } },
      imprint: { externalLink: { url: 'https://pax.family/impressum', target: '_blank' } },
    },
    footerOrder: [
      'organization',
      'codeOfConduct',
      'support',
      'donate',
      'termsAndConditions',
      'dataPrivacy',
      'imprint',
    ],
  },
  // Labels of the re-purposed footer slots (links.pages above), in the languages of pax.family and
  // worded as there. pax.family picks its language from the browser, its URLs are the same in every
  // language. Other locales of ocelot.social fall back to English.
  locales: {
    de: {
      site: {
        paxFamily: 'PAX Family',
        paxMission: 'Leitbild',
        paxPress: 'Presse',
        paxCooperations: 'Kooperationen',
      },
    },
    en: {
      site: {
        paxFamily: 'PAX Family',
        paxMission: 'Guiding Principles',
        paxPress: 'Press',
        paxCooperations: 'Cooperations',
      },
    },
    es: {
      site: {
        paxFamily: 'PAX Family',
        paxMission: 'Principios rectores',
        paxPress: 'Prensa',
        paxCooperations: 'Cooperaciones',
      },
    },
    fr: {
      site: {
        paxFamily: 'PAX Family',
        paxMission: 'Principes directeurs',
        paxPress: 'Presse',
        paxCooperations: 'Coopérations',
      },
    },
    ru: {
      site: {
        paxFamily: 'PAX Family',
        paxMission: 'Устав',
        paxPress: 'Пресса',
        paxCooperations: 'Партнёрства',
      },
    },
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
