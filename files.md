---
title: Files
description: Every item Michael Soto submitted for the CS 499 final project, readable on this site or downloadable.
permalink: /files/
---
{%- comment -%}
  The Files page: every item submitted for the final project in one table.
  Programmer: Michael Soto | Date: December 9, 2026
  Intent: a reader who wants the files themselves finds them all here, each beside the page
  where it can be read without downloading anything.
  Decision: links and sizes come from _data/downloads.yml, which the copy script writes from the
  files themselves. The table repeats its roles for screen readers because it stacks on a phone.
{%- endcomment -%}
{%- assign d = site.data.downloads -%}

# Files

<p class="lead">Everything submitted for the CS&nbsp;499 final project, readable on this site or downloadable. The same files are uploaded to Brightspace with the final project.</p>

<div class="stack-table">
<table role="table">
<caption>Word files open in Microsoft Word or any word processor. Each zip holds a project's code as submitted.</caption>
<thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Item</th><th scope="col" role="columnheader">On this site</th><th scope="col" role="columnheader">File</th></tr></thead>
<tbody role="rowgroup">
<tr role="row"><th scope="row" role="rowheader">Professional self-assessment</th><td role="cell" data-label="On this site"><a href="{{ "/" | relative_url }}">Home page</a></td><td role="cell" data-label="File"><a href="{{ d.self_assessment.file | relative_url }}">Word, {{ d.self_assessment.size }}</a></td></tr>
<tr role="row"><th scope="row" role="rowheader">Code review video</th><td role="cell" data-label="On this site"><a href="{{ "/code-review/" | relative_url }}">Code Review page</a></td><td role="cell" data-label="File"><a href="https://youtu.be/tAk-HPgGxas">Video on YouTube, 29:30</a></td></tr>
<tr role="row"><th scope="row" role="rowheader">Enhancement One narrative</th><td role="cell" data-label="On this site"><a href="{{ "/enhancement-one/#narrative" | relative_url }}">Enhancement One page</a></td><td role="cell" data-label="File"><a href="{{ d.enhancement_one.narrative.file | relative_url }}">Word, {{ d.enhancement_one.narrative.size }}</a></td></tr>
<tr role="row"><th scope="row" role="rowheader">Enhancement One code, pirate agent</th><td role="cell" data-label="On this site"><a href="https://github.com/MichaelJSoto/pirate-agent">Repository on GitHub</a></td><td role="cell" data-label="File"><a href="{{ d.enhancement_one.code.file | relative_url }}">Zip, {{ d.enhancement_one.code.size }}</a></td></tr>
<tr role="row"><th scope="row" role="rowheader">Enhancement Two narrative</th><td role="cell" data-label="On this site"><a href="{{ "/enhancement-two/#narrative" | relative_url }}">Enhancement Two page</a></td><td role="cell" data-label="File"><a href="{{ d.enhancement_two.narrative.file | relative_url }}">Word, {{ d.enhancement_two.narrative.size }}</a></td></tr>
<tr role="row"><th scope="row" role="rowheader">Enhancement Two code, course planner</th><td role="cell" data-label="On this site"><a href="https://github.com/MichaelJSoto/abcu-course-planner">Repository on GitHub</a></td><td role="cell" data-label="File"><a href="{{ d.enhancement_two.code.file | relative_url }}">Zip, {{ d.enhancement_two.code.size }}</a></td></tr>
<tr role="row"><th scope="row" role="rowheader">Enhancement Three narrative</th><td role="cell" data-label="On this site"><a href="{{ "/enhancement-three/#narrative" | relative_url }}">Enhancement Three page</a></td><td role="cell" data-label="File"><a href="{{ d.enhancement_three.narrative.file | relative_url }}">Word, {{ d.enhancement_three.narrative.size }}</a></td></tr>
<tr role="row"><th scope="row" role="rowheader">Enhancement Three code, shelter dashboard</th><td role="cell" data-label="On this site"><a href="https://github.com/MichaelJSoto/grazioso-salvare-dashboard">Repository on GitHub</a></td><td role="cell" data-label="File"><a href="{{ d.enhancement_three.code.file | relative_url }}">Zip, {{ d.enhancement_three.code.size }}</a></td></tr>
</tbody>
</table>
</div>

The original code from CS&nbsp;300, CS&nbsp;340 and CS&nbsp;370 is in each repository's `original` folder, linked from its enhancement page.
