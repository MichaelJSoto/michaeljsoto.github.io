---
title: Files
description: Every item Michael Soto submitted for the CS 499 final project, readable on this site or downloadable.
permalink: /files/
---
{%- comment -%}
  The Files page: every item submitted for the final project in one table.
  Programmer: Michael Soto | Date: December 9, 2026
  Intent: a reader who wants the files themselves finds them all here, each beside the place
  where it can be read without downloading anything, the original code included.
  Decision: links and sizes come from _data/downloads.yml, which the copy script writes from the
  files themselves. The table repeats its roles for screen readers because it stacks on a phone,
  and each download link carries hidden words naming its item, so a screen reader's list of
  links tells the Word files apart.
{%- endcomment -%}
{%- assign d = site.data.downloads -%}

# Files

<p class="lead">Everything submitted for the CS&nbsp;499 final project, readable on this site or downloadable. The same files are uploaded to Brightspace with the final project.</p>

<div class="stack-table">
<table role="table">
<caption>Word files open in Microsoft Word or any word processor. Each zip holds a project’s enhanced code and, in its <code>original</code> folder, the code from the original course.</caption>
<thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Item</th><th scope="col" role="columnheader">Read online</th><th scope="col" role="columnheader">File</th></tr></thead>
<tbody role="rowgroup">
<tr role="row"><th scope="row" role="rowheader">Professional self-assessment</th><td role="cell" data-label="Read online"><a href="{{ "/" | relative_url }}">Home page</a></td><td role="cell" data-label="File"><a href="{{ d.self_assessment.file | relative_url }}"><span class="visually-hidden">Self-assessment, </span>Word, {{ d.self_assessment.size }}</a></td></tr>
<tr role="row"><th scope="row" role="rowheader">Code review video</th><td role="cell" data-label="Read online"><a href="{{ "/code-review/" | relative_url }}">Code Review page</a></td><td role="cell" data-label="File"><a href="https://youtu.be/tAk-HPgGxas">Video on YouTube, 29:30</a></td></tr>
<tr role="row"><th scope="row" role="rowheader">Enhancement One narrative</th><td role="cell" data-label="Read online"><a href="{{ "/enhancement-one/#narrative" | relative_url }}">Enhancement One page</a></td><td role="cell" data-label="File"><a href="{{ d.enhancement_one.narrative.file | relative_url }}"><span class="visually-hidden">Enhancement One narrative, </span>Word, {{ d.enhancement_one.narrative.size }}</a></td></tr>
<tr role="row"><th scope="row" role="rowheader">Enhancement One code</th><td role="cell" data-label="Read online"><a href="https://github.com/MichaelJSoto/pirate-agent">pirate-agent on GitHub</a></td><td role="cell" data-label="File"><a href="{{ d.enhancement_one.code.file | relative_url }}"><span class="visually-hidden">Enhancement One code, </span>Zip, {{ d.enhancement_one.code.size }}</a></td></tr>
<tr role="row"><th scope="row" role="rowheader">Original CS&nbsp;370 notebook and SNHU starter files</th><td role="cell" data-label="Read online"><a href="https://github.com/MichaelJSoto/pirate-agent/tree/main/original">pirate-agent/original on GitHub</a></td><td role="cell" data-label="File">In the Enhancement One zip, folder <code>original</code></td></tr>
<tr role="row"><th scope="row" role="rowheader">Enhancement Two narrative</th><td role="cell" data-label="Read online"><a href="{{ "/enhancement-two/#narrative" | relative_url }}">Enhancement Two page</a></td><td role="cell" data-label="File"><a href="{{ d.enhancement_two.narrative.file | relative_url }}"><span class="visually-hidden">Enhancement Two narrative, </span>Word, {{ d.enhancement_two.narrative.size }}</a></td></tr>
<tr role="row"><th scope="row" role="rowheader">Enhancement Two code</th><td role="cell" data-label="Read online"><a href="https://github.com/MichaelJSoto/abcu-course-planner">abcu-course-planner on GitHub</a></td><td role="cell" data-label="File"><a href="{{ d.enhancement_two.code.file | relative_url }}"><span class="visually-hidden">Enhancement Two code, </span>Zip, {{ d.enhancement_two.code.size }}</a></td></tr>
<tr role="row"><th scope="row" role="rowheader">Original CS&nbsp;300 program and catalog file</th><td role="cell" data-label="Read online"><a href="https://github.com/MichaelJSoto/abcu-course-planner/tree/main/original">abcu-course-planner/original on GitHub</a></td><td role="cell" data-label="File">In the Enhancement Two zip, folder <code>original</code></td></tr>
<tr role="row"><th scope="row" role="rowheader">Enhancement Three narrative</th><td role="cell" data-label="Read online"><a href="{{ "/enhancement-three/#narrative" | relative_url }}">Enhancement Three page</a></td><td role="cell" data-label="File"><a href="{{ d.enhancement_three.narrative.file | relative_url }}"><span class="visually-hidden">Enhancement Three narrative, </span>Word, {{ d.enhancement_three.narrative.size }}</a></td></tr>
<tr role="row"><th scope="row" role="rowheader">Enhancement Three code</th><td role="cell" data-label="Read online"><a href="https://github.com/MichaelJSoto/grazioso-salvare-dashboard">grazioso-salvare-dashboard on GitHub</a></td><td role="cell" data-label="File"><a href="{{ d.enhancement_three.code.file | relative_url }}"><span class="visually-hidden">Enhancement Three code, </span>Zip, {{ d.enhancement_three.code.size }}</a></td></tr>
<tr role="row"><th scope="row" role="rowheader">Original CS&nbsp;340 module and notebook</th><td role="cell" data-label="Read online"><a href="https://github.com/MichaelJSoto/grazioso-salvare-dashboard/tree/main/original">grazioso-salvare-dashboard/original on GitHub</a></td><td role="cell" data-label="File">In the Enhancement Three zip, folder <code>original</code></td></tr>
</tbody>
</table>
</div>
