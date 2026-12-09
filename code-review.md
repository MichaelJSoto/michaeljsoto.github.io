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
  cookies until the reader presses play. Each chapter link reloads the frame above at that time
  (the frame's name is its target), so a reader never leaves the page; no script is needed. A
  line of text sits behind the frame until the player paints over it. The transcript and the
  findings tables come from the same files the review was built from.
{%- endcomment -%}

# Code Review

<p class="lead">A recorded walkthrough of all three original projects: what each one does, the weaknesses a structured review checklist turns up, and the enhancements planned in response. I recorded it in November 2026 for Milestone One, before any enhancement work began.</p>

<div class="video">
  <p class="video-wait" aria-hidden="true">The video is loading from YouTube. If it does not appear, the link below opens it there.</p>
  <iframe name="review" src="https://www.youtube-nocookie.com/embed/tAk-HPgGxas" title="CS 499 Milestone One: Code Review" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>

[Watch the code review on YouTube](https://youtu.be/tAk-HPgGxas) (29:30)

## Chapters

Each chapter starts the video above at its time.

<ul class="chapters">
<li><a href="https://www.youtube-nocookie.com/embed/tAk-HPgGxas?start=0&amp;autoplay=1" target="review">0:00 Opening: goal, purpose, and review method</a></li>
<li><a href="https://www.youtube-nocookie.com/embed/tAk-HPgGxas?start=101&amp;autoplay=1" target="review">1:41 Software Design and Engineering: CS&nbsp;370 pirate agent</a></li>
<li><a href="https://www.youtube-nocookie.com/embed/tAk-HPgGxas?start=667&amp;autoplay=1" target="review">11:07 Algorithms and Data Structures: CS&nbsp;300 course planner</a></li>
<li><a href="https://www.youtube-nocookie.com/embed/tAk-HPgGxas?start=1163&amp;autoplay=1" target="review">19:23 Databases: CS&nbsp;340 Grazioso Salvare dashboard</a></li>
<li><a href="https://www.youtube-nocookie.com/embed/tAk-HPgGxas?start=1708&amp;autoplay=1" target="review">28:28 Closing: summary and next steps</a></li>
</ul>

## Transcript

The narration, word for word as recorded. Each section heading starts the video above at its time.

{% include transcript.html %}

## What the Review Found

The review logged 12 findings in each project, 36 in all, each named by the letter of its category (S for software design, A for algorithms, D for databases) and its number. Each enhancement page shows what changed in response, measured against the original.

{% include findings.html %}
