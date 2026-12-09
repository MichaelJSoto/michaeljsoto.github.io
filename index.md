---
title: Computer Science ePortfolio
description: Michael Soto's CS 499 ePortfolio at Southern New Hampshire University. A professional self-assessment, a code review, and three enhanced artifacts with their original code, measured results and narratives.
---
{%- comment -%}
  The home page: the professional self-assessment first, as the Final Project guidelines ask,
  then one entry for each piece of the work.
  Programmer: Michael Soto | Date: October 27, 2026 | Updated: December 9, 2026
  Intent: a reader learns who I am and what the artifacts prove before opening any of them.
  Decision: the self-assessment text is written here by render_site.py from the same source as
  the Word copy, so the two cannot drift apart. Each entry under The Work keeps the id its
  section had when the whole site was one page, so older links still land on it.
{%- endcomment -%}

# Professional Self-Assessment

I entered the Computer Science program at Southern New Hampshire University in fall 2025 aiming to become a software developer, and I am finishing it in December 2026 with a narrower target: secure AI software engineering, building software that uses AI with security designed in from the start. I have not held a software job yet. This ePortfolio, built in my capstone course, CS&nbsp;499, is my work history instead. It holds three projects from earlier courses, each rebuilt, tested, and measured beside its original code. Five sections below are named for the program's five outcomes, and the last two say where I am headed and how the three artifacts fit together.

<nav class="on-page on-page-toc" aria-label="On this page">
<p class="label">On this page</p>
<ul>
<li><a href="#outcome1-collaborating-in-a-team">Outcome&nbsp;1: Collaborating in a Team</a></li>
<li><a href="#outcome2-communicating-with-stakeholders">Outcome&nbsp;2: Communicating With Stakeholders</a></li>
<li><a href="#outcome3-data-structures-and-algorithms">Outcome&nbsp;3: Data Structures and Algorithms</a></li>
<li><a href="#outcome4-software-engineering-and-databases">Outcome&nbsp;4: Software Engineering and Databases</a></li>
<li><a href="#outcome5-security">Outcome&nbsp;5: Security</a></li>
<li><a href="#where-i-am-headed">Where I Am Headed</a></li>
<li><a href="#how-the-three-artifacts-fit-together">How the Three Artifacts Fit Together</a></li>
<li><a href="#the-work">The Work</a></li>
</ul>
</nav>

## Outcome&nbsp;1: Collaborating in a Team

My program was online, so I never shared a codebase with a classmate. Collaboration happened in writing instead, starting on the discussion boards. In CS&nbsp;330, a classmate planned to steer a camera with a game controller, and my reply explained why ignoring small stick movements one axis at a time makes diagonal moves feel sticky, and how to fix it. In CS&nbsp;370, another classmate wrote that AlphaGo Zero learned Go without any domain rules, and I quoted the original paper to show it still needed the game's rules. Useful review is specific and checkable.

I treated instructor feedback the way a team treats review comments, and seven of my capstone pull requests answer it directly. My 26 merged pull requests record the reason for each change. Contributing guides and pull request templates tell the next developer how to join, and a test fails whenever a function lacks its comment. My tools also help other people decide: the planner says whether a plan is provably the shortest, so an advisor knows how far to trust it, and the dashboard lets shelter staff download a shortlist for trainers. One gap remains. No second developer has reviewed my code yet, and my repositories are ready for the first one.

## Outcome&nbsp;2: Communicating With Stakeholders

Stakeholders rarely read code, so the program kept asking me to write for people who would not. For CS&nbsp;305, I wrote a vulnerability assessment for Artemis Financial and then a report explaining why its web application needed SHA-256 checksums and HTTPS backed by a 2048-bit RSA certificate. The client needed reasons, not code.

CS&nbsp;360 taught me that a launch plan is communication too. My weight-tracking app texted users who reached a goal weight, but research for the launch plan showed that Google Play restricts the SMS permission to default messaging, phone, and assistant apps. An honest plan had to say so. Mine holds the text back for version 1.0, because the system notification I had already built carries the same message. In the capstone, my 29-minute code review video covers 36 findings for a peer or manager, and two of my READMEs speak to advisors or shelter staff before developers.

## Outcome&nbsp;3: Data Structures and Algorithms

MAT&nbsp;230 taught me graphs and adjacency lists, and CS&nbsp;300 taught me to compare data structures on paper. For Project One, I wrote pseudocode for one course catalog using a vector, a hash table, and a binary search tree, then worked out each operation's running time. The catalog runs nearly in order, CSCI100 through CSCI400, and sorted input turns a plain binary search tree into a chain, so loading it costs O(n²) unless the tree balances itself. That analysis was half the skill.

The capstone made me measure. At 100,000 courses, a sorted vector beat my balanced tree at three of four operations. Only insertion kept the tree: adding one course to the vector cost over 300 times what the tree needed. Big-O gave me the shape of the answer. Measurement picked the winner. I now state a structure's cost, test it against real numbers, and record the trade-off for the next maintainer.

## Outcome&nbsp;4: Software Engineering and Databases

My engineering habits took shape in testing. In CS&nbsp;320, I traced every customer requirement for the contact, task, and appointment services to JUnit tests and finished with 71 passing tests and 100 percent coverage on all six production files.

Databases came next. My CS&nbsp;360 app keeps users, daily weights, and a goal weight in SQLite on the phone. In CS&nbsp;465, I built a travel site whose Express API reads MongoDB, and a Postman collection of 24 requests and 54 assertions checks it in one command. Each capstone project runs its tests on every push through GitHub Actions: 140 in Python, 83 in C++ on two compilers, and 254 against a real MongoDB server. I pin behavior with tests before I change it.

## Outcome&nbsp;5: Security

CS&nbsp;305 gave me the tools: an OWASP Dependency-Check scan of a project's libraries, SHA-256 checksums that show whether data changed, and certificates for HTTPS. The capstone gave me humility. My own code review found the CS&nbsp;340 lab database password typed into a notebook that sat in a public repository for nearly three months, so I made that repository private and rebuilt the project from a clean history, with every credential in a file Git ignores. An audit of my CS&nbsp;370 agent's dependencies then found 18 known security advisories against its Keras version. Neither problem was exotic. Both came from trusting something I had not checked.

I now read my own code the way an attacker would. Every input is untrusted until checked. My planner checks each catalog line, my dashboard passes every database filter through an allowlist, and my agent refuses a saved model whose SHA-256 digest does not match, because a crafted model file can run code when it loads.

## Where I Am Headed

The program narrowed my goal instead of changing it. Job postings for AI and machine learning roles asked first for software skills such as Python, Git, testing, and continuous integration, so my artifacts lead with tests, pipelines, and input validation rather than model accuracy. Security postings listed CompTIA Security+. I plan to earn it after graduation, then one cloud AI certification, and later a master's degree once real work shows me which gap to close. My values came from the same work. I measure before I claim, I say plainly what a result does not prove, and I write code for the person who reads it next.

## How the Three Artifacts Fit Together

Each artifact stands for one layer of the software I want to build: a learning model, the algorithms that make decisions, and the database underneath. [Enhancement One](/enhancement-one/) is the model. My CS&nbsp;370 pirate agent became a tested Python package that refuses a tampered model. [Enhancement Two](/enhancement-two/) holds the algorithms: my CS&nbsp;300 course planner, now a C++ library built on a prerequisite graph, with loop detection and a semester plan that says when no shorter plan exists. The database layer is [Enhancement Three](/enhancement-three/), my CS&nbsp;340 Grazioso Salvare dashboard, rebuilt around a MongoDB server with least-privilege accounts, schema validation, and indexes proven with query plans.

All three began in my [code review video](/code-review/). Algorithm design (Outcome&nbsp;3) is strongest in the planner, security (Outcome&nbsp;5) in the dashboard, and engineering practice (Outcome&nbsp;4) in all three, while the video, the READMEs, and the pull requests carry collaboration and communication (Outcomes&nbsp;1 and 2). Each enhancement page in the ePortfolio shows what the original did, what changed, and the evidence.

## The Work
{: .part}

<ul class="work">
<li>
<h3 id="code-review"><a href="{{ "/code-review/" | relative_url }}">Code Review</a></h3>
<p class="meta">Milestone One, a 29:30 video recorded in November 2026</p>
<p>A walkthrough of all three original projects before any enhancement began: 36 findings from a structured review checklist, and the enhancement planned for each project.</p>
</li>
<li>
<h3 id="enhancement-one-software-design-and-engineering"><a href="{{ "/enhancement-one/" | relative_url }}">Enhancement One: Software Design and Engineering</a></h3>
<p class="meta">Pirate agent from CS&nbsp;370, Python and deep Q-learning</p>
<p class="meta outcomes-meta">{{ site.data.outcomes.enhancement_one }}</p>
<p>One notebook became a tested Python package. The same training run fell from 384 games in 179.9 seconds to 296 games in 18.0 seconds, and known dependency advisories fell from 19 to 0.</p>
</li>
<li>
<h3 id="enhancement-two-algorithms-and-data-structures"><a href="{{ "/enhancement-two/" | relative_url }}">Enhancement Two: Algorithms and Data Structures</a></h3>
<p class="meta">ABCU course planner from CS&nbsp;300, C++</p>
<p class="meta outcomes-meta">{{ site.data.outcomes.enhancement_two }}</p>
<p>One 514-line program became a graph-based library that plans semesters. At 100,000 courses, adding one course took 712.5 nanoseconds in the AVL tree against 221,901.7 for a sorted vector.</p>
</li>
<li>
<h3 id="enhancement-three-databases"><a href="{{ "/enhancement-three/" | relative_url }}">Enhancement Three: Databases</a></h3>
<p class="meta">Grazioso Salvare dashboard from CS&nbsp;340, Python and MongoDB</p>
<p class="meta outcomes-meta">{{ site.data.outcomes.enhancement_three }}</p>
<p>A notebook and a CRUD module became a locked-down database and a standalone dashboard. Each rescue search now examines exactly the dogs it returns, 25, 19 or 32 documents, instead of 9,999.</p>
</li>
</ul>

Every file submitted for the final project, from the Word narratives to the code zips, is on the [Files page]({{ "/files/" | relative_url }}).
