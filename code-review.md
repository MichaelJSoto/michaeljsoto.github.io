---
title: Code Review
description: Michael Soto's CS 499 Milestone One code review, a recorded walkthrough of the three original projects and the 36 findings that planned their enhancements.
permalink: /code-review/
---
{%- comment -%}
  The code review page: the Milestone One video, its chapters, and what it found in each project.
  Programmer: Michael Soto | Date: December 9, 2026
  Intent: a reader can watch the whole review, jump to one project, or read what it found first.
  Decision: the video plays from YouTube's privacy-enhanced address, which sets no tracking
  cookies until the reader presses play; the chapter links open YouTube at each time.
{%- endcomment -%}

# Code Review

<p class="lead">A recorded walkthrough of all three original projects: what each one does, the weaknesses a structured review checklist turns up, and the enhancements planned in response. I recorded it in November 2026 for Milestone One, before any enhancement work began.</p>

<div class="video">
  <iframe src="https://www.youtube-nocookie.com/embed/tAk-HPgGxas" title="CS 499 Milestone One: Code Review" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

[Watch the code review on YouTube](https://youtu.be/tAk-HPgGxas) (29:30)

## Chapters

- [0:00 Opening: goal, purpose, and review method](https://youtu.be/tAk-HPgGxas?t=0)
- [1:41 Software Design and Engineering: CS&nbsp;370 pirate agent](https://youtu.be/tAk-HPgGxas?t=101)
- [11:07 Algorithms and Data Structures: CS&nbsp;300 course planner](https://youtu.be/tAk-HPgGxas?t=667)
- [19:23 Databases: CS&nbsp;340 Grazioso Salvare dashboard](https://youtu.be/tAk-HPgGxas?t=1163)
- [28:28 Closing: summary and next steps](https://youtu.be/tAk-HPgGxas?t=1708)

## What the Review Found

The review logged 12 findings in each project, 36 in all. Each enhancement page shows what changed in response, measured against the original.

- **Pirate agent, CS&nbsp;370.** Twelve findings, two of them bugs in the SNHU starter file. See [Enhancement One]({{ "/enhancement-one/" | relative_url }}).
- **ABCU course planner, CS&nbsp;300.** Twelve findings, five of them proven live with small, bad catalog files. See [Enhancement Two]({{ "/enhancement-two/" | relative_url }}).
- **Grazioso Salvare dashboard, CS&nbsp;340.** Twelve findings. The lab password sat in the notebook, and the read method passed any filter to the server, including one that runs JavaScript there. See [Enhancement Three]({{ "/enhancement-three/" | relative_url }}).
