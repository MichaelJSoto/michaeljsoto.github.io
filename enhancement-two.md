---
title: "Enhancement Two: Algorithms and Data Structures"
description: The CS 300 ABCU course planner, rebuilt from one C++ file into a tested library built on a prerequisite graph. Measured before and after, the code, and the full narrative.
permalink: /enhancement-two/
---
{%- comment -%}
  The Enhancement Two page: the CS 300 ABCU course planner, before and after.
  Programmer: Michael Soto | Date: December 9, 2026
  Intent: everything a reader needs to judge this enhancement on one page: what changed,
  measured; the outcomes it meets; the code itself; where to check each claim; and the full narrative.
  Decision: the table, code excerpts, chart and narrative are included from files that scripts
  build from the repository and the Word narrative, so this page cannot disagree with them.
{%- endcomment -%}
{%- assign files = site.data.downloads.enhancement_two -%}

# Enhancement Two: Algorithms and Data Structures

<p class="lead">The artifact is the ABCU course planner from CS&nbsp;300, Data Structures and Algorithms: Analysis and Design: a C++ command-line program for academic advisors, built on a self-balancing binary search tree. I rebuilt the single 514-line program into a tested C++ library that models prerequisites as a directed graph, plans a student’s semesters, and measures its own data structure choice.</p>

{% include outcomes.html id="enhancement_two" %}

<nav class="on-page on-page-split" aria-label="On this page">
<div>
<p class="label">On this page</p>
<ul>
<li><a href="#before-and-after">Before and After</a></li>
<li><a href="#code-and-downloads">Code and Downloads</a></li>
<li><a href="#the-code-before-and-after">The Code, Before and After</a></li>
<li><a href="#benchmarks">Benchmarks</a></li>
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

{% include ledger.html id="enhancement_two" %}

## Code and Downloads

- [Enhanced code on GitHub](https://github.com/MichaelJSoto/abcu-course-planner) (version 2.4.4)
- [Original CS&nbsp;300 program and the catalog file SNHU supplied](https://github.com/MichaelJSoto/abcu-course-planner/tree/main/original)
- [The nine pull requests that built it](https://github.com/MichaelJSoto/abcu-course-planner/pulls?q=is%3Apr+is%3Amerged)
- [Changelog](https://github.com/MichaelJSoto/abcu-course-planner/blob/main/CHANGELOG.md)
- [Download the code]({{ files.code.file | relative_url }}) (zip, {{ files.code.size }})
- [Download the narrative]({{ files.narrative.file | relative_url }}) (Word, {{ files.narrative.size }})

## The Code, Before and After

Code review <a href="{{ "/code-review/#finding-a6" | relative_url }}">finding A6</a>: CS&nbsp;300 loaded a catalog where two courses required each other. Its only check was that each prerequisite names a real course. The library runs a three-color depth-first search over the whole catalog in O(V&nbsp;+&nbsp;E) and returns the loop course by course, so the error message can name it.

{% include excerpts/two-before.html %}

{% include excerpts/two-after.html %}

## Benchmarks

{% include figure.html id="planner_benchmark_structures" alt="Four log-scale line charts of nanoseconds per course for the AVL tree, std::map, std::unordered_map and a sorted vector on catalogs of 1,000 to 100,000 courses. The sorted vector is fastest at listing in order, but adding one course costs it over 200,000 nanoseconds at 100,000 courses, far above the other three." caption="Four data structures on catalogs of 1,000 to 100,000 courses, from BENCHMARKS.md; lower is faster. The sorted vector beat the AVL tree at loading, lookup and listing. Adding one course, where the vector cost over 300 times as much, kept the tree." %}

## Evidence

- [Benchmarks](https://github.com/MichaelJSoto/abcu-course-planner/blob/main/docs/BENCHMARKS.md): what Big-O predicts, the four structures measured at 100,000 courses, the graph algorithms' costs and the semester-plan quality test.
- [Raw results](https://github.com/MichaelJSoto/abcu-course-planner/tree/main/docs/evidence): the CSV and JSON files behind every chart and table, and the machine they ran on.
- [Algorithms and their costs](https://github.com/MichaelJSoto/abcu-course-planner#algorithms-and-their-costs): each task, its algorithm, its Big-O cost and the file that holds it.
- [Security table](https://github.com/MichaelJSoto/abcu-course-planner#security): each risk in the catalog file and the test that covers it.
- [Continuous integration](https://github.com/MichaelJSoto/abcu-course-planner/actions/workflows/ci.yml): a build with warnings as errors and the tests, on Windows with MSVC and on Ubuntu with GCC, AddressSanitizer and UBSan, on every push.

## Narrative

{% include narratives/enhancement-two.html %}
