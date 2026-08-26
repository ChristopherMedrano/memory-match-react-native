# Game Design

## Current Game

Memory Match is a landscape, offline memory-card game. A player selects a deck
and level, then matches pairs of face-down cards to complete the round.

The local content currently provides two easy levels:

- A starter level with six pairs (12 cards).
- A family-example level with five pairs (10 cards).

The level uses a 900 ms mismatch reveal delay, disables hints, and records the
score as completed moves.

## Level Configuration

| Deck | Level | Pairs | Cards | Reveal delay | Hints | Score |
| --- | --- | ---: | ---: | ---: | --- | --- |
| Starter | `easy_1` | 6 | 12 | 900 ms | Off | Moves |
| Family example | `easy_family` | 5 | 10 | 900 ms | Off | Moves |

## Rules

1. Select a face-down, unmatched card to reveal it.
2. Select a second card. This completes one move.
3. Matching cards remain face-up and count as one matched pair.
4. Non-matching cards remain visible briefly, then turn face-down again.
5. If a third card is selected while a mismatch is still visible, the oldest
   revealed card turns face-down and the newest card stays available to pair.
6. The round is won when every pair is matched. A restart creates a newly
   shuffled round with the same deck and level.

The game-state engine is UI-independent: its transitions accept and return game
data without rendering components or using React hooks. Shuffling can be
injected in tests for deterministic verification.

## Character Profiles

Each character record is content data rather than UI-specific state. The profile
supports the following fields:

| Field | Purpose | Display behavior |
| --- | --- | --- |
| Character ID | Stable internal identifier used by decks and asset mappings. | Not shown to players. |
| Display name | Player-facing character name. | Shown in the gallery and profile heading. |
| Bio | Short descriptive profile text. | Shown on the character-detail screen. |
| Hero image ID | Reference to the character’s primary artwork. | Rendered as the profile image. |
| Catchphrase audio ID | Reference to an optional audio clip. | Enables the **Play Catchphrase** action when available. |
| Facts | Label-and-value details, such as date of birth, favorite room, hobby, or favorite song. | Shown as profile fact cards. |
| Tags | One or more grouping labels. | The first tag is shown as a profile badge. |
| Set ID | Optional collection membership. | Used to organize content; not shown directly. |

Date of birth is represented as a labeled fact rather than a dedicated field,
so profile details can remain flexible without changing the content schema.
