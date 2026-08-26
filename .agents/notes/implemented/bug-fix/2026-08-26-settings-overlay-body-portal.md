# Agent Note: Settings overlay portals to body and stacks nav when narrow

Status: implemented

English | [中文](2026-08-26-settings-overlay-body-portal.zh.md)

## Problem

The settings overlay is a `position: fixed; inset: 0` layer rendered next to the sidebar-foot trigger. Any ancestor that is a containing block for fixed descendants — `transform`, `filter`, `backdrop-filter`, `contain: paint` — traps that overlay inside the sidebar column (`overflow: hidden` on `sidebarCol`). The 800px panel is then clipped to the rail (~56px collapsed, ~260px expanded), the mask no longer covers the chat column, and the 188px nav rail leaves a content column too narrow for the General rows, so labels wrap to one word and header actions overlap the close control.

The same crush appears when the overlay *does* cover the viewport but the viewport itself is at or below ~720px (Cursor's side browser, split windows): `max-width: calc(100vw - 48px)` shrinks the panel while the nav stays 188px.

This is the same trap `Modal`, `OnboardingSurface`, `ImageLightbox`, and `Toast` already escape by portaling to `document.body`. Settings onboarding chrome was moved out of this shell in [onboarding-step-owned-takeover-chrome](2026-08-06-onboarding-step-owned-takeover-chrome.md); the settings *modal* overlay was left in the sidebar tree.

## Decision

`SettingsPanel` renders through `createPortal(..., document.body)`, matching `Modal`. The trigger stays in `sidebar.settings`. At overlay/`viewport` widths at or below 720px the panel is a column: the nav rail becomes a wrapping horizontal row so the content column keeps the overlay width, and the header wraps instead of overlapping the close control.

## Alternatives considered

**Skin-only CSS that drops `backdrop-filter` on `sidebarCol`.** A theme can introduce the containing block, and removing one property does not stop the next `transform` or `filter` on the same column. The overlay still lives under `overflow: hidden`. The viewport-narrow crush is independent of filter.

**Reuse the `Modal` primitive for the settings panel.** `Modal` owns a single-card header and does not host the 188px section nav plus per-section slot column the settings shell composes. Wrapping that layout would fork `Modal` or punch a settings-shaped hole through it.

**Container queries on the overlay instead of a viewport media query.** Useful if the overlay stayed trapped at a width the viewport media query would miss. The body portal makes overlay width equal the viewport, so `@media (max-width: 720px)` is the same test with broader support.

## Consequences

A theme or layout that paints `backdrop-filter` or `transform` on the sidebar no longer clips or shrinks the settings dialog. Viewports at or below 720px show a wrapping nav instead of a crushed content column. Onboarding takeover chrome remains step-owned via `OnboardingSurface`; this portal is only the settings modal.

## Testing

`packages/client/ui-settings-general/tests/settings-root.client.spec.tsx` asserts the dialog's overlay is a child of `document.body` and is absent from the trigger's render container. Existing close-path, nav, and onboarding-chrome tests keep covering the panel once it is portaled.
