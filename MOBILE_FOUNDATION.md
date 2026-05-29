# Outsmart AI Mobile Foundation

## 1. Audit

What ports conceptually:

- Product loop: hub -> level map -> prompt duel -> reward -> cosmetics -> profile.
- Game rules: level catalog, tier gates, XP, credits, boss levels, hints, success detection.
- Avatar/shop systems: base avatar config, starter items, owned/equipped item model, credit economy.
- AI abstraction: provider boundary, success evaluator, cached responses, fallback behavior.

What must be rebuilt natively:

- Routing: `react-router-dom` becomes Expo Router native stacks/tabs.
- Layout: Tailwind/web panels become React Native components, safe areas, keyboard-aware duel screen, native lists.
- Storage: `localStorage`/server SQLite become on-device SQLite with an outbox queue.
- Auth: web JWT/Clerk assumptions are removed from the first app. Account auth becomes a later gateway.
- Input/share: browser clipboard/window APIs become native APIs later.
- Payments: Stripe web flow becomes App Store/Play Billing IAP through a monetization gateway later.

Web UX patterns that should die:

- Desktop dashboard density, hover states, sticky sidebars, huge multi-column shop filters, web modals as primary flow, browser-style login/register gate, leaderboard as a core local screen, sandbox as a premium web page.

Mobile UX replacements:

- Bottom tabs for core loops, full-screen duel arena, large touch targets, compressed stat pills, FlatList level path, avatar-first creator, shop cards with fast buy/equip, native haptics, safe-area-aware screens, keyboard composer pinned to the bottom.

Defer until backend/cloud phase:

- Real accounts, cloud sync, leaderboards, remote content feeds, online AI calls, AI moderation service, notifications, ads, IAP receipts, analytics export, account deletion/download, live operations.

## 2. Exact Stack

Chosen stack:

- Expo SDK `54.0.33`
- React Native `0.81.5`
- React `19.1.0`
- TypeScript `5.9`
- Expo Router `6.0`
- Expo SQLite for local-first persistence
- Zustand for app state
- Expo SecureStore reserved for future auth/session secrets
- Expo LinearGradient + Haptics for polish
- EAS build profiles via `mobile/eas.json`

This is the right path because it keeps React mental-model reuse, produces real native Android/iOS apps, preserves Expo iteration speed, and does not lock the app to a backend before the product loop is proven.

## 3. Architecture

Current folders:

```text
packages/game-core/
  src/avatar.ts
  src/levels.ts
  src/localAi.ts
  src/progression.ts
  src/shop.ts
  src/success.ts
  src/types.ts

mobile/
  app/_layout.tsx
  app/(tabs)/home.tsx
  app/(tabs)/map.tsx
  app/(tabs)/avatar.tsx
  app/(tabs)/shop.tsx
  app/(tabs)/profile.tsx
  app/duel/[levelId].tsx
  src/components/
  src/data/local/
  src/foundation/
  src/providers/
  src/services/ai/
  src/services/monetization/
  src/services/remoteConfig/
  src/services/sync/
  src/services/telemetry/
  src/state/
```

Navigation:

- Root native stack: tabs plus duel detail route.
- Bottom tabs: Hub, Map, Avatar, Shop, Profile.
- Duel is a pushed full-screen route so it can later use custom transitions, boss intros, and focused audio/haptics.

State:

- Zustand owns hydrated local player state and commands.
- `game-core` remains pure TypeScript. It has no React, Express, Expo, or DB dependency.
- SQLite repositories own persistence and future sync outbox writes.

Local storage:

- `player_profile` stores the local snapshot.
- `duel_attempts` records history.
- `ai_cache` caches AI replies by level/history key.
- `outbox_events` queues analytics/sync events for the later backend.

AI service:

- `sendDuelMessage` is the app-facing API.
- It checks feature flags, cache, optional remote gateway, and local packaged fallback.
- Success detection remains deterministic in `game-core`.

Future hooks:

- `services/sync/syncGateway.ts`: cloud sync push/pull.
- `services/remoteConfig/remoteConfig.ts`: feature flags/live content.
- `services/monetization/monetization.ts`: IAP/ads product boundary.
- `services/telemetry/telemetry.ts`: local event capture now, analytics export later.

## 4. Mobile Redesign

The native app now uses:

- A premium dark violet/cyan brand system based on existing colors.
- Duolingo-style hub momentum: next action, streak, stats, progress.
- Fortnite-style shop energy: featured cosmetic cards, currency, buy/equip loop.
- Wii/Mii-style avatar editing: immediate avatar preview and swatch controls.
- Native duel flow: large arena, clear target, turns-left pressure, bottom composer.

## 5. Local-First Model

The app works without backend dependency:

- Local profile is created automatically.
- The 100-level catalog is packaged.
- Progression and rewards run on-device.
- AI duels are playable through packaged local logic.
- Events are queued locally for future sync.

It is not trapped locally because all nonlocal concerns already sit behind replaceable interfaces.

## 6. AI Design

Now:

- Device logic: turn count, success/failure, rewards.
- Packaged logic/content: level catalog, forbidden phrases, hints, local AI fallback.
- Cache: repeat prompts reuse stored local/remote replies.

Later:

- Remote AI gateway can be enabled by remote config.
- Backend can handle provider keys, model routing, safety filters, moderation, rate limits, and cost controls.
- Device keeps deterministic success detection so rewards are not dependent on a model's self-report.

## 7. Store-Ready Structure

Already accounted for:

- No unnecessary permissions are requested.
- Bundle IDs are reserved in `app.json`.
- EAS profiles are defined.
- Auth/session storage is isolated for SecureStore later.
- Purchases/ads are isolated from game economy.
- Analytics uses an outbox instead of direct SDK calls from screens.
- AI is isolated so moderation and provider routing can be added server-side.
- Account/data lifecycle belongs in the future auth/sync gateway, not scattered through UI.

## 8. Build Phases

Build now:

- Native app shell.
- Hub, map, duel, avatar, shop, profile.
- Local SQLite persistence.
- Local AI fallback.
- Shared game-core package.
- Android Metro bundle validation.

Build next:

- Native avatar renderer upgrade with SVG/canvas-quality art.
- Boss intro animations and reward overlays.
- Mission screen and daily challenge rotation.
- Real locker screen and full shop filtering.
- Local notification reminders after permission design.

Build later:

- Auth.
- Cloud sync.
- Remote AI gateway and moderation.
- Live content/remote config service.
- IAP/receipt validation.
- Ads.
- Analytics warehouse.
- App Store/Play Store submission assets.

## MacBook Testing Workflow

1. Upgrade Node to `.nvmrc`:

```bash
nvm install
nvm use
```

2. Install:

```bash
npm install
```

3. Typecheck:

```bash
npm run typecheck --workspace=@outsmart-ai/game-core
npm run typecheck --workspace=outsmart-ai-mobile
```

4. Run Android:

```bash
npm run android
```

5. If Android Studio emulator is not running, start one from Android Studio first, then rerun `npm run android`.

6. iOS later on the same Mac:

```bash
npm run ios
```

## Migration Roadmap

1. Keep web/server running while mobile proves the native loop.
2. Move any reusable game logic from `server/src/game` into `packages/game-core`.
3. Replace local AI gateway with remote backend gateway behind `onlineAiEnabled`.
4. Add auth only after local profile/account lifecycle is specified.
5. Add sync as event reconciliation, not blind profile overwrite.
6. Add IAP after shop economy and premium path SKUs are final.
7. Add moderation before allowing open-ended online AI prompts at scale.
