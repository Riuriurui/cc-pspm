---
title: "Vibecode Gallerie"
type: "Side Project"
period: "2025"
tags: ["AI", "Vibe Coding", "React", "Gallery", "Creative"]
description: "A curated gallery of AI-generated code experiments — exploring the aesthetic and creative potential of vibe coding."
order: 2
---

## What is Vibecode Gallerie?

Vibecode Gallerie is a personal gallery and playground for AI-assisted creative coding experiments. The idea is simple: use LLMs to generate interesting visual or interactive code snippets, curate the best ones, and present them in a clean, browsable format.

Think of it as a sketchbook — but the pencil is a language model.

## The Concept

"Vibe coding" is a loose term for the practice of using AI to write code through natural language prompts, often focusing on aesthetic or creative outcomes rather than traditional software engineering goals. It's fast, playful, and often produces surprising results.

The gallery captures that energy: each entry is a self-contained visual experiment, annotated with the prompt that generated it and any human edits that shaped the final result.

## Why It Matters

For me, Vibecode Gallerie is about two things:

1. **Exploring creative AI workflows** — understanding where LLMs excel at code generation and where they fall flat
2. **Making the process visible** — showing the prompt, the iteration, and the result together tells a richer story than the output alone

It's also a way to share the fun side of working with AI — not the enterprise pitch, but the genuine delight of seeing a strange prompt turn into something beautiful or unexpected.

## Technical Notes

- Built with React + Next.js
- Each experiment is a standalone React component, sandboxed with an iframe
- Metadata (prompt, tags, date) stored in MDX frontmatter
- Fully static — no backend, deploys to Vercel in seconds

## Gallery Highlights

Some of my favorite experiments so far:

- **Liquid Typography** — animated SVG text that responds to cursor position
- **Noise Landscape** — Perlin noise rendered as a scrolling 3D terrain
- **Color Clock** — a clock where each second maps to a unique color state
- **Particle Constellations** — interactive canvas that connects nearby particles on hover
