---
title: Thomas IDX Lab
slug: thomas-idx-lab
language: en
description: An upstream-based Indonesian stock market analytics platform with an independent Rust REST API, interactive charts and transparent data quality information.
status: production
featured: true
published: true
technologies: [Rust, Axum, JavaScript, Lightweight Charts, GitHub Actions]
repository: https://github.com/Thomasfilemon/idx
demo: https://thomasfilemon.github.io/idx/
cover: /projects/thomas-stock.webp
coverAlt: BBCA candlestick and volume chart in the actual Stock Explorer interface
coverWidth: 878
coverHeight: 337
coverCaption: Actual repository screenshot · 27 November 2026
architecture: [Browser / GitHub Pages, Rust + Axum REST service, Provider integrations & cache]
---
## Overview and problem

Stock data is useful only when its provenance, freshness and completeness are understandable. The project extends an existing financial data toolkit into an independently hosted web application for exploring Indonesian stocks.

## Role and attribution

This is a personal learning and portfolio fork of [fzn0x/idx](https://github.com/fzn0x/idx), licensed under MIT. The upstream work includes providers, CLI, MCP and analytical foundations. My fork extends these with an independent REST service, bilingual dashboard, historical charting, data quality handling, cursor-based navigation, deployment workflows and browser regression tests. It is not an official IDX service or an upstream-operated application.

## Features

- Market overview with benchmark, coverage, movers and activity.
- Stock Explorer with issuer search, watchlist, shareable ticker and range links.
- Daily OHLCV observations, weekly all-history exploration, volume, and candlestick or line fallback.
- SMA20/50/200, EMA20, RSI14 and MACD series.
- Source, freshness, stale and provisional labels, plus loading, empty and error states.

![Market Overview screenshot from repository documentation, provider data on 27 November 2026](/projects/thomas-market.webp)

## Architecture

The static HTML and native JavaScript modules on GitHub Pages call an independently hosted Rust/Axum REST service on Render. The service reuses upstream provider integrations and caching rather than duplicating data acquisition. Responses carry source and freshness metadata. A pinned, self-hosted TradingView Lightweight Charts module renders historical observations.

The [REST documentation](https://github.com/Thomasfilemon/idx/blob/main/docs/thomas-lab.md) describes health, quote, market and history contracts. Those examples are not an exhaustive endpoint count.

## Engineering decisions and challenges

- **Keep the frontend modular and lightweight:** native JavaScript modules avoid a framework migration without a demonstrated need.
- **Respect incomplete data:** candlesticks require genuine OHLC values; a valid close can still support a line chart. Missing sessions are not invented.
- **Separate calculation from viewport:** warm up indicators using available observations before cropping the visible range. Earlier history is fetched as users navigate backward; the chart remains mounted during pagination.
- **Provide explicit provenance:** provider timestamps, cache and stale flags help distinguish delayed records from an unavailable service.

## Validation and results

The repository includes Rust checks, Node tests, container checks and browser regression tests covering controlled loading, empty, failure and stale scenarios. A GitHub Pages deployment of main commit [a55e92c](https://github.com/Thomasfilemon/idx/commit/a55e92cc016746b72714878e240fb0eb33528e57) succeeded on 30 November 2026. The corresponding CI run reported an overall failure with macOS cancelled; other listed jobs including browser smoke succeeded. This is recorded evidence, not a newly executed test or live uptime guarantee.

Source: [CI record](https://github.com/Thomasfilemon/idx/actions/runs/46410333388) · [Deployment record](https://github.com/Thomasfilemon/idx/actions/runs/46410333309) · [Repository README](https://github.com/Thomasfilemon/idx/blob/main/README.md).

## Limitations and next steps

Provider observations may be delayed, incomplete or stale; indicator continuity depends on available data and trading calendar coverage. The free backend may sleep between requests. Future improvements include deeper validation of provider coverage and operational reliability. No financial performance, benchmark or test-count claims are made.
