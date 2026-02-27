# National Beer Die League (NDL) — Claude Instructions

## Project Overview

A simple marketing/informational website for the National Beer Die League. The goal is to keep everything minimal and fun — no over-engineering. The audience is college-aged beer die players across the US.

## The Game

Beer die (aka Snappa) is a 2v2 outdoor/tailgate drinking game:
- 4 players, 2 per side of a long table
- Each player has a cup of beer in front of them
- Players alternate "hucking" the die high into the air (min ~10 feet)
- **Scoring:**
  - Die lands in opponent's cup → **3 points**
  - Die hits opponent's half of the table and rolls off → **1 point**
  - Defending team can catch the die after it leaves the table to negate the point

## Pages (Keep It Simple)

1. **Home** — hero image, tagline, high-level vibe, quick game summary
2. **Events** — list of upcoming/past events (cards or simple list)
3. **Event Detail** — individual event page with info, bracket/results if applicable
4. *(Optional)* **Rules** or **About** — brief page explaining the game

## Style & Feel

- **Audience:** College-aged, casual, fun, competitive
- **Theme:** Dice are a core visual motif — use die faces (⚀⚁⚂⚃⚄⚅), dot patterns, and pips as design elements
- **Vibe:** Tailgate energy — bold typography, high contrast, maybe dark backgrounds with punchy accent colors
- **Keep it fun**, not corporate. Think rec league, not ESPN.
- Dice pip patterns can be used as decorative backgrounds, dividers, borders, or icons

## Technical Constraints

- Keep it simple — no unnecessary frameworks or complexity
- Static or minimal-backend preferred unless a feature clearly requires otherwise
- Mobile-friendly (players will check this on their phones at parties)
- Fast load times — no heavy assets without good reason

## General Guidelines

- Favor simplicity over cleverness
- Don't add pages, features, or abstractions not listed above without asking
- Don't over-engineer event data — a simple JSON file or hardcoded data is fine for now
- Prioritize the visual/UI feel — this site lives or dies on its vibe
