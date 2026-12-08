# Ads and analytics setup

Tracking is not active on the storefront. No GA4 measurement ID, Google Ads conversion ID/label, or Meta Pixel ID is configured. The current `TekVexAnalytics` helper writes diagnostic messages to the browser console; it does not send events to an analytics or advertising provider.

## Before enabling tracking

Provide the account-owned identifiers and confirm the privacy/consent requirements that apply to the intended US campaign and any other target region:

- GA4 Measurement ID (`G-…`), if GA4 will be used.
- Google Ads conversion ID and conversion label, if Google Ads purchase measurement will be used.
- Meta Pixel ID, if Meta Ads measurement will be used.
- The approved consent behavior and privacy copy for those providers.

Do not place credentials or private API secrets in frontend files. Browser measurement IDs are public identifiers, but they should still be the owner's real IDs and must be approved before release.

## Current event hooks

- `view_product`: product detail opened.
- `checkout_redirect`: outbound click to that product's Payhip page.

These are interaction hooks only. An outbound click is not a confirmed sale. Purchase attribution must be configured using the payment provider's supported confirmation/integration path, and verified with a real test environment or a non-financial test event before reporting purchases as conversions.

## Deployment note

The current Content Security Policy limits scripts and connections to the storefront origin plus Google Fonts. Review and update the policy narrowly for any selected analytics provider, then validate its requests and consent behavior before production ads. Never add a guessed ID or report tracking as active until a live request has been verified.
