/**
 * HubSpot: account settings + the consent-gated browser script (visitor
 * tracking and the live chat / chatbot widget).
 *
 * Which chatflow shows, its look and its replies are managed in HubSpot
 * (Chatflows); this file only decides when the script may run. Contact form
 * leads are sent server-side from /api/contact and don't depend on it.
 */

/** HubSpot account "1367 studio", hosted in the EU data centre. */
export const HUBSPOT_PORTAL_ID = import.meta.env.PUBLIC_HUBSPOT_PORTAL_ID || '150087573';
/** Form "1367studio.com contact form", which receives the contact form leads. */
export const HUBSPOT_FORM_GUID = '60000902-2d72-43a6-b310-6550c26d316b';
const HUBSPOT_SCRIPT = `https://js-eu1.hs-scripts.com/${HUBSPOT_PORTAL_ID}.js`;

interface HubSpotConversations {
  clear: () => void;
  widget: { load: () => void; refresh: () => void; remove: () => void };
}

/** An array until the script loads, then an object that runs commands. */
type HubSpotQueue = unknown[][] | { push: (command: unknown[]) => unknown };

declare global {
  interface Window {
    _hsq?: HubSpotQueue;
    _hsp?: HubSpotQueue;
    disableHubSpotCookieBanner?: boolean;
    HubSpotConversations?: HubSpotConversations;
    hsConversationsOnReady?: (() => void)[];
  }
}

let loaded = false;
let allowed = false;

function pushConsent(granted: boolean) {
  window._hsp = window._hsp || [];
  window._hsp.push([
    'setHubSpotConsent',
    { analytics: granted, advertisement: granted, functionality: granted },
  ]);
  window._hsq = window._hsq || [];
  // Refusing sets a lasting do-not-track cookie, so accepting must clear it.
  window._hsq.push(granted ? ['doNotTrack', { track: true }] : ['doNotTrack']);
}

/** Loads tracking + chat. Only ever called once cookies are accepted. */
export function enableHubSpot() {
  allowed = true;
  // Our own banner collects the choice; never show HubSpot's on top of it.
  window.disableHubSpotCookieBanner = true;
  pushConsent(true);

  if (loaded) {
    window.HubSpotConversations?.widget.load();
    return;
  }
  loaded = true;

  // The visitor may change their mind before the chat has finished loading.
  window.hsConversationsOnReady = [
    () => {
      if (!allowed) removeChat();
    },
  ];

  const s = document.createElement('script');
  s.id = 'hs-script-loader';
  s.async = true;
  s.defer = true;
  s.src = HUBSPOT_SCRIPT;
  document.head.appendChild(s);
}

/** Stops tracking, drops HubSpot's cookies and removes the chat. */
export function disableHubSpot() {
  allowed = false;
  if (!loaded) return;
  pushConsent(false);
  window._hsp?.push(['revokeCookieConsent']);
  removeChat();
}

function removeChat() {
  window.HubSpotConversations?.clear();
  window.HubSpotConversations?.widget.remove();
}

/** Page view + chat targeting for a client-side (Barba) navigation. */
export function trackHubSpotPageView() {
  if (!loaded || !allowed) return;
  window._hsq?.push(['setPath', window.location.pathname + window.location.search]);
  window._hsq?.push(['trackPageView']);
  window.HubSpotConversations?.widget.refresh();
}
