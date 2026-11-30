---
title: CourtHost
slug: courthost
language: en
description: A mobile-first tennis session manager for player rosters, balanced matchmaking, scoring, and public session sharing.
status: in-development
featured: true
published: true
technologies: [React, TypeScript, Supabase, PostgreSQL, Vitest]
repository: https://github.com/Thomasfilemon/CourtHost
architecture: [React / TypeScript interface, Supabase Auth & RPC, PostgreSQL / session data]
---
## Overview and problem

Informal tennis sessions can involve manual scheduling, score recording and leaderboard calculation. CourtHost is designed to help a host coordinate one court and share session progress with players.

## Role and objectives

I am developing this personal project as a mobile-first application. The goal is to simplify session management while keeping match rules, stored results and access boundaries consistent. The MVP is deliberately scoped to one venue and one court rather than a general booking platform.

## Features and architecture

The React/TypeScript interface is organized around player management, sessions, match scheduling, score entry, history and read-only public views. Supabase Auth identifies hosts; PostgreSQL stores player and session data, with transactional RPC operations for host-managed changes. Public views are designed to expose only the shared session, and realtime updates support session progress.

## Engineering decisions

- Database constraints and normalized match participants preserve important invariants beyond client-side validation.
- Session-specific player snapshots preserve historical names and ratings after roster changes.
- Random and skill-balanced matchmaking are part of the documented MVP design.
- The frontend avoids automatic retries for write requests so a timeout does not silently duplicate a session.
- A constrained, mobile-friendly sheet layout keeps headers and actions accessible while the form scrolls.

## Testing and validation

The repository's [verification report](https://github.com/Thomasfilemon/CourtHost/blob/main/VERIFICATION.md) documents passing TypeScript, lint, Vitest, bilingual smoke and production build checks, plus responsive Chrome layout tests with fixtures. The checks were documented by the project; they were not rerun for this portfolio. Tests mock the hosted database, and hosted end-to-end validation remains outstanding.

References: [Product specification](https://github.com/Thomasfilemon/CourtHost/blob/main/docs/COURTHOST_PRODUCT_SPEC.md) · [Database model](https://github.com/Thomasfilemon/CourtHost/blob/main/docs/COURTHOST_DATABASE_MODEL.md).

## Limitations and next steps

CourtHost remains in development. Hosted end-to-end verification, additional visual QA and bundle optimization are outstanding. No public live demo or authentic publishable screenshot has been verified for this case study; neither is fabricated.
