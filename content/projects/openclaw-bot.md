---
title: "OpenClaw Bot"
type: "Side Project"
period: "2024"
tags: ["AI", "Automation", "Python", "Open Source", "Bot"]
description: "An open-source automation bot powered by LLMs, built to explore the edges of AI-assisted workflows."
order: 1
---

## What is OpenClaw Bot?

OpenClaw is an open-source automation bot I built to explore how far you can push LLMs for real-world task automation. It started as a personal productivity experiment and evolved into a flexible framework that others can fork and adapt.

The core idea: give the bot a goal, and let it break down, plan, and execute multi-step tasks — with a human checkpoint loop for anything consequential.

## Why I Built It

I was frustrated with how rigid most automation tools are. If your workflow doesn't fit the template, you're stuck. OpenClaw is different: instead of pre-defined actions, the bot reasons about what to do next, uses available tools, and self-corrects when it hits a dead end.

It's also a learning project — a hands-on way for me to deeply understand agent architectures, prompt engineering patterns, and the failure modes of LLM-driven automation.

## Technical Stack

- **Core**: Python 3.11, OpenAI + Anthropic APIs
- **Agent loop**: Custom ReAct-style implementation with tool use
- **Tools**: Web browsing, file system, shell commands, structured data extraction
- **Safety**: Human-in-the-loop confirmation for destructive or irreversible actions

## Key Features

- **Multi-step planning**: Decomposes complex goals into executable steps
- **Tool use**: Modular tool system — easy to add new capabilities
- **Memory**: Short-term working memory + persistent task journal
- **Configurable safety**: Granular control over which actions require human confirmation
- **Pluggable LLMs**: Works with OpenAI, Anthropic, and local models via Ollama

## Learnings

Building OpenClaw taught me more about AI product design than any blog post could. The hardest problems aren't technical — they're around trust, control, and how to communicate uncertainty to users in a way that doesn't paralyze them.

These learnings directly informed how I think about AI feature design in my PM work.
