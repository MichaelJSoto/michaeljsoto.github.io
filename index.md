---
layout: default
title: ePortfolio
---

## Welcome

This ePortfolio presents my work from the Computer Science Capstone (CS&nbsp;499) at Southern New Hampshire University. It brings together three projects from earlier courses, each enhanced to show growth in software design and engineering, algorithms and data structures, and databases. Every enhancement includes the original code, the enhanced code, and a narrative explaining what changed and which course outcomes it meets.

My focus is secure AI software engineering: building well-structured software that uses AI, with security designed in from the start.

## Professional Self-Assessment

Coming in December 2026.

## Code Review

A recorded walkthrough of all three original projects: what each one does, the weaknesses a structured review checklist turns up, and the enhancements planned in response. I recorded it in November 2026 for Milestone One, before any enhancement work began.

<div class="video">
  <iframe src="https://www.youtube-nocookie.com/embed/tAk-HPgGxas" title="CS 499 Milestone One: Code Review" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

[Watch the code review on YouTube](https://youtu.be/tAk-HPgGxas) (29:30)

Jump to a section:

- [0:00 Opening: goal, purpose, and review method](https://youtu.be/tAk-HPgGxas?t=0)
- [1:41 Software Design and Engineering: CS&nbsp;370 pirate agent](https://youtu.be/tAk-HPgGxas?t=101)
- [11:07 Algorithms and Data Structures: CS&nbsp;300 course planner](https://youtu.be/tAk-HPgGxas?t=667)
- [19:23 Databases: CS&nbsp;340 Grazioso Salvare dashboard](https://youtu.be/tAk-HPgGxas?t=1163)
- [28:28 Closing: summary and next steps](https://youtu.be/tAk-HPgGxas?t=1708)

## Enhancement One: Software Design and Engineering

**Artifact:** Pirate treasure-hunt intelligent agent from CS&nbsp;370, Current and Emerging Trends in Computer Science. A deep Q-learning agent written in Python.

**Enhancement:** I rebuilt the single CS&nbsp;370 notebook into a tested, configurable, and secured Python package with its own command-line tool.

- Eight modules with no global state, in place of one notebook that shared a global model and exploration rate
- Mazes load from files, and a generator builds only solvable ones; every maze and setting is validated before use
- Early stopping that actually runs (the notebook declared it and never read it), and a saved model whose SHA-256 is checked before every load
- 140 automated tests run on every push, and pinned dependencies took 19 known security advisories down to 0
- The same reference run on the same laptop dropped from 384 training games in 179.9 seconds to 296 games in 18.0 seconds, with every route the shortest one

**Code:**

- [Enhanced code on GitHub](https://github.com/MichaelJSoto/pirate-agent) (version 2.1.2)
- [Original CS&nbsp;370 notebook and SNHU starter files](https://github.com/MichaelJSoto/pirate-agent/tree/main/original)
- [The seven pull requests that built it](https://github.com/MichaelJSoto/pirate-agent/pulls?q=is%3Apr+is%3Amerged)
- [Changelog](https://github.com/MichaelJSoto/pirate-agent/blob/main/CHANGELOG.md)

**Narrative:** coming in December 2026.

## Enhancement Two: Algorithms and Data Structures

**Artifact:** ABCU course planner from CS&nbsp;300, Data Structures and Algorithms: Analysis and Design. A C++ program built on a self-balancing binary search tree.

**Planned enhancement:** model course prerequisites as a directed graph, detect impossible prerequisite loops, generate a semester plan with a topological sort, and benchmark the data structure choices.

## Enhancement Three: Databases

**Artifact:** Grazioso Salvare animal shelter dashboard from CS&nbsp;340, Client/Server Development. A Python and MongoDB application.

**Planned enhancement:** harden the database layer with credentials kept out of the code, least-privilege user roles, schema validation, protection against query injection, and indexes measured with query plans.
