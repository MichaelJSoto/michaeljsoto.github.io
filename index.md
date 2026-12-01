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

**Narrative:** The pirate agent began as my CS&nbsp;370 Project Two in October 2026: one Jupyter notebook in which a deep Q-learning network learns to guide a pirate through an 8 by 8 maze to the treasure from any of its 50 open cells. I chose it because my focus is secure AI software engineering, and this artifact has a neural network at its center. The graded run won from every cell. That score hid a prototype, and my Milestone One code review logged 12 findings against it, two of them bugs in the SNHU starter file.

Refactoring a learning system needs anchors. Before changing any structure, I pinned its behavior with tests, down to the network's exact 8,708 weights, and those tests caught my own mistakes. A starter bug taught a harder lesson. Fixing the broken line was not enough, because the reward function checked for a revisited cell before an invalid move, and only a test of the reward exposed that. I now treat a saved model as code, not data, so a model file must match its SHA-256 before Keras sees it. Two rounds of instructor feedback on comments became the last two pull requests, which gave every function, class, and test a docstring and made a missing one fail the checks. Outcomes&nbsp;2, 4, and 5 are met, and the maze validator and generator add evidence for Outcome&nbsp;3. Collaboration, Outcome&nbsp;1, stays partly met until another developer reviews the code.

## Enhancement Two: Algorithms and Data Structures

**Artifact:** ABCU course planner from CS&nbsp;300, Data Structures and Algorithms: Analysis and Design. A C++ command-line program for academic advisors, built on a self-balancing binary search tree.

**Enhancement:** I rebuilt the single 514-line CS&nbsp;300 program into a tested C++ library that models prerequisites as a directed graph, plans a student's semesters, and measures its own data structure choice.

- Seven library modules in place of one file, built with CMake and tested on two compilers: MSVC on Windows, and GCC on Linux with AddressSanitizer and UBSan
- A three-color depth-first search refuses any catalog with a prerequisite loop and names every course in it, in O(V&nbsp;+&nbsp;E); CS&nbsp;300 loaded such a file and reported success
- Every course a student must finish first, not only the direct prerequisites, from a memoized search that expands each shared prerequisite once
- A term-by-term semester plan from Kahn's topological sort and a priority queue, in O(V&nbsp;log&nbsp;V&nbsp;+&nbsp;E), with a lower bound that says when no shorter plan exists; on 216,000 random catalogs it matched the exact best plan in all but 48 and never lost more than one term
- Benchmarks at 100,000 courses kept the AVL tree on evidence: adding one course took 712.5 nanoseconds against 221,901.7 for a sorted vector, and lookups ran 31% faster than `std::map`
- Every catalog line is validated as untrusted input, and 83 automated tests run on every push

**Code:**

- [Enhanced code on GitHub](https://github.com/MichaelJSoto/abcu-course-planner) (version 2.4.3)
- [Original CS&nbsp;300 program and the catalog file SNHU supplied](https://github.com/MichaelJSoto/abcu-course-planner/tree/main/original)
- [The eight pull requests that built it](https://github.com/MichaelJSoto/abcu-course-planner/pulls?q=is%3Apr+is%3Amerged)
- [Benchmark results](https://github.com/MichaelJSoto/abcu-course-planner/blob/main/docs/BENCHMARKS.md)
- [Changelog](https://github.com/MichaelJSoto/abcu-course-planner/blob/main/CHANGELOG.md)

**Narrative:** The planner began as my CS&nbsp;300 Project Two in June 2026: one file that loaded a course catalog into an AVL tree I wrote by hand, listed the courses in order, and showed one course with its direct prerequisites. Its algorithms stopped there. I chose it because CS&nbsp;300 is where Big-O analysis first changed a decision I made, yet I had never measured that decision. My Milestone One code review logged 12 findings against it, and five of them were proven live with small, bad files.

The enhancement states every cost and then checks it. Finding the fewest terms exactly is NP-complete, so the planner pairs a fast greedy plan with a lower bound and reports honestly when the plan may not be the shortest. My biggest lesson was that Big-O predicts the shape of a result, not the winner. A sorted vector beat my tree on three of the four operations, and only insertion, at over 300 times the tree's cost, justified keeping the tree. Comments were checked too. Instructor feedback asked for useful comments, so the last two pull requests put one above every function and test case and then rewrote the thin ones. This work meets Outcomes&nbsp;3, 4, and 5 and adds evidence for Outcome&nbsp;2; Outcome&nbsp;1 is partly met, because no second developer has reviewed the code yet.

## Enhancement Three: Databases

**Artifact:** Grazioso Salvare animal shelter dashboard from CS&nbsp;340, Client/Server Development. A Python and MongoDB application.

**Planned enhancement:** harden the database layer with credentials kept out of the code, least-privilege user roles, schema validation, protection against query injection, and indexes measured with query plans.
