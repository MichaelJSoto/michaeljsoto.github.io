---
title: "Enhancement Three: Databases"
description: The CS 340 Grazioso Salvare dashboard, rebuilt into a locked-down MongoDB back end and a standalone Dash dashboard. Measured before and after, the code, and the full narrative.
permalink: /enhancement-three/
---
{%- comment -%}
  The Enhancement Three page: the CS 340 Grazioso Salvare dashboard, before and after.
  Programmer: Michael Soto | Date: December 9, 2026
  Intent: everything a reader needs to judge this enhancement on one page: what changed,
  measured; the outcomes it meets; the code itself; where to check each claim; and the full narrative.
  Decision: the table, code excerpts, screenshots and narrative are included from files that
  scripts build from the repository and the Word narrative, so this page cannot disagree with them.
{%- endcomment -%}
{%- assign files = site.data.downloads.enhancement_three -%}

# Enhancement Three: Databases

<p class="lead">The artifact is the Grazioso Salvare animal shelter dashboard from CS&nbsp;340, Client/Server Development: a Python and MongoDB application that helps a search and rescue dog trainer find candidates among 10,000 Austin Animal Center records. I rebuilt the CS&nbsp;340 CRUD module and Jupyter notebook into a locked-down MongoDB back end and a standalone Dash dashboard that reads through a read-only account.</p>

{% include outcomes.html id="enhancement_three" %}

<nav class="on-page on-page-split" aria-label="On this page">
<div>
<p class="label">On this page</p>
<ul>
<li><a href="#before-and-after">Before and After</a></li>
<li><a href="#code-and-downloads">Code and Downloads</a></li>
<li><a href="#the-code-before-and-after">The Code, Before and After</a></li>
<li><a href="#the-dashboard-before-and-after">The Dashboard, Before and After</a></li>
<li><a href="#evidence">Evidence</a></li>
<li><a href="#narrative">Narrative</a></li>
</ul>
</div>
<div>
<p class="label">In the narrative</p>
<ul>
<li><a href="#narrative-artifact-description">Artifact Description</a></li>
<li><a href="#narrative-justification-for-inclusion">Justification for Inclusion</a></li>
<li><a href="#narrative-course-outcomes">Course Outcomes</a></li>
<li><a href="#narrative-reflection-on-the-process">Reflection on the Process</a></li>
<li><a href="#narrative-references">References</a></li>
</ul>
</div>
</nav>

## Before and After

{% include ledger.html id="enhancement_three" %}

## Code and Downloads

- [Enhanced code on GitHub](https://github.com/MichaelJSoto/grazioso-salvare-dashboard) (version 2.5.3)
- [Original CS&nbsp;340 files, with the lab password redacted](https://github.com/MichaelJSoto/grazioso-salvare-dashboard/tree/main/original)
- [The nine pull requests that built it](https://github.com/MichaelJSoto/grazioso-salvare-dashboard/pulls?q=is%3Apr+is%3Amerged)
- [Changelog](https://github.com/MichaelJSoto/grazioso-salvare-dashboard/blob/main/CHANGELOG.md)
- [Download the code]({{ files.code.file | relative_url }}) (zip, {{ files.code.size }})
- [Download the narrative]({{ files.narrative.file | relative_url }}) (Word, {{ files.narrative.size }})

## The Code, Before and After

Code review <a href="{{ "/code-review/#finding-d10" | relative_url }}">finding D10</a>: the CS&nbsp;340 `read()` method passed any filter to MongoDB, `$where` included, and one `$where` filter ran for 26.1 seconds and returned all 10,000 records. The enhanced query builder rebuilds every filter from an allowlist of fields, comparison operators and typed values, and the server runs with JavaScript turned off.

{% include excerpts/three-before.html %}

{% include excerpts/three-after-operators.html %}

{% include excerpts/three-after-build.html %}

## The Dashboard, Before and After

Both screenshots show the Water Rescue search: the CS&nbsp;340 dashboard first, then version 2.5.3 below it.

{% include figure.html id="dashboard_cs340_water_rescue" alt="The CS 340 dashboard with Water Rescue selected: radio buttons, a wide table of 25 records showing every field, a pie chart of nine breeds, and a map with one pin." caption="CS&nbsp;340: the dashboard ran only inside Jupyter, in the course’s Codio workspace, and loaded all 10,000 records into the browser at start-up." %}

{% include figure.html id="dashboard_enhanced_water_rescue" alt="The enhanced dashboard with Water Rescue selected: rescue-type buttons, 25 candidate dogs in a paged table, the selected dog's details and map location, a bar chart of breeds, and a table of outcomes." caption="Version 2.5.3: a standalone Dash app that asks the server for ten rows at a time through a read-only account." %}

## Evidence

- [Measured evidence](https://github.com/MichaelJSoto/grazioso-salvare-dashboard/blob/main/docs/evidence/README.md): what the server examined for each rescue query, what the indexes cost, paging, the outage test and the CS&nbsp;340 module on a default server, produced by `scripts/evidence.py`.
- [What changed from CS&nbsp;340](https://github.com/MichaelJSoto/grazioso-salvare-dashboard#what-changed-from-cs-340): all 12 findings, D1 to D12, each with its change and the test that proves it.
- [Accounts and roles](https://github.com/MichaelJSoto/grazioso-salvare-dashboard#accounts-and-roles): what each of the three accounts can and cannot do, asserted by a test against the server.
- [Security controls](https://github.com/MichaelJSoto/grazioso-salvare-dashboard#security-controls): each threat, its control and the file that holds it.
- [Continuous integration](https://github.com/MichaelJSoto/grazioso-salvare-dashboard/actions/workflows/ci.yml): lint and format checks, the tests against a real MongoDB server with logins on, and pip-audit on every push.

## Narrative

{% include narratives/enhancement-three.html %}
