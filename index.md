---
layout: default
title: ePortfolio
---

## Professional Self-Assessment

I entered the Computer Science program at Southern New Hampshire University in fall 2025 aiming to become a software developer, and I am finishing it in December 2026 with a narrower target: secure AI software engineering, building software that uses AI with security designed in from the start. I have not held a software job yet. This ePortfolio, built in my capstone course, CS&nbsp;499, is my work history instead. It holds three projects from earlier courses, each rebuilt, tested, and measured beside its original code. Five sections below are named for the program's five outcomes, and the last two say where I am headed and how the three artifacts fit together.

### Outcome&nbsp;1: Collaborating in a Team

My program was online, so I never shared a codebase with a classmate. Collaboration happened in writing instead, starting on the discussion boards. In CS&nbsp;330, a classmate planned to steer a camera with a game controller, and my reply explained why ignoring small stick movements one axis at a time makes diagonal moves feel sticky, and how to fix it. In CS&nbsp;370, another classmate wrote that AlphaGo Zero learned Go without any domain rules, and I quoted the original paper to show it still needed the game's rules. Useful review is specific and checkable.

I treated instructor feedback the way a team treats review comments, and seven of my capstone pull requests answer it directly. My 26 merged pull requests record the reason for each change. Contributing guides and pull request templates tell the next developer how to join, and a test fails whenever a function lacks its comment. My tools also help other people decide: the planner says whether a plan is provably the shortest, so an advisor knows how far to trust it, and the dashboard lets shelter staff download a shortlist for trainers. One gap remains. No second developer has reviewed my code yet, and my repositories are ready for the first one.

### Outcome&nbsp;2: Communicating With Stakeholders

Stakeholders rarely read code, so the program kept asking me to write for people who would not. For CS&nbsp;305, I wrote a vulnerability assessment for Artemis Financial and then a report explaining why its web application needed SHA-256 checksums and HTTPS backed by a 2048-bit RSA certificate. The client needed reasons, not code.

CS&nbsp;360 taught me that a launch plan is communication too. My weight-tracking app texted users who reached a goal weight, but research for the launch plan showed that Google Play restricts the SMS permission to default messaging, phone, and assistant apps. An honest plan had to say so. Mine holds the text back for version 1.0, because the system notification I had already built carries the same message. In the capstone, my 29-minute code review video covers 36 findings for a peer or manager, and two of my READMEs speak to advisors or shelter staff before developers.

### Outcome&nbsp;3: Data Structures and Algorithms

MAT&nbsp;230 taught me graphs and adjacency lists, and CS&nbsp;300 taught me to compare data structures on paper. For Project One, I wrote pseudocode for one course catalog using a vector, a hash table, and a binary search tree, then worked out each operation's running time. The catalog runs nearly in order, CSCI100 through CSCI400, and sorted input turns a plain binary search tree into a chain, so loading it costs O(n²) unless the tree balances itself. That analysis was half the skill.

The capstone made me measure. At 100,000 courses, a sorted vector beat my balanced tree at three of four operations. Only insertion kept the tree: adding one course to the vector cost over 300 times what the tree needed. Big-O gave me the shape of the answer. Measurement picked the winner. I now state a structure's cost, test it against real numbers, and record the trade-off for the next maintainer.

### Outcome&nbsp;4: Software Engineering and Databases

My engineering habits took shape in testing. In CS&nbsp;320, I traced every customer requirement for the contact, task, and appointment services to JUnit tests and finished with 71 passing tests and 100 percent coverage on all six production files.

Databases came next. My CS&nbsp;360 app keeps users, daily weights, and a goal weight in SQLite on the phone. In CS&nbsp;465, I built a travel site whose Express API reads MongoDB, and a Postman collection of 14 requests and 33 assertions checks it in one command. Each capstone project runs its tests on every push through GitHub Actions: 140 in Python, 83 in C++ on two compilers, and 254 against a real MongoDB server. I pin behavior with tests before I change it.

### Outcome&nbsp;5: Security

CS&nbsp;305 gave me the tools: an OWASP Dependency-Check scan of a project's libraries, SHA-256 checksums that show whether data changed, and certificates for HTTPS. The capstone gave me humility. My own code review found the CS&nbsp;340 lab database password typed into a notebook that sat in a public repository for nearly three months, so I made that repository private and rebuilt the project from a clean history, with every credential in a file Git ignores. An audit of my CS&nbsp;370 agent's dependencies then found 18 known security advisories against its Keras version. Neither problem was exotic. Both came from trusting something I had not checked.

I now read my own code the way an attacker would. Every input is untrusted until checked. My planner checks each catalog line, my dashboard passes every database filter through an allowlist, and my agent refuses a saved model whose SHA-256 digest does not match, because a crafted model file can run code when it loads.

### Where I Am Headed

The program narrowed my goal instead of changing it. Job postings for AI and machine learning roles asked first for software skills such as Python, Git, testing, and continuous integration, so my artifacts lead with tests, pipelines, and input validation rather than model accuracy. Security postings listed CompTIA Security+. I plan to earn it after graduation, then one cloud AI certification, and later a master's degree once real work shows me which gap to close. My values came from the same work. I measure before I claim, I say plainly what a result does not prove, and I write code for the person who reads it next.

### How the Three Artifacts Fit Together

Each artifact stands for one layer of the software I want to build: a learning model, the algorithms that make decisions, and the database underneath. [Enhancement One](#enhancement-one-software-design-and-engineering) is the model. My CS&nbsp;370 pirate agent became a tested Python package that refuses a tampered model. [Enhancement Two](#enhancement-two-algorithms-and-data-structures) holds the algorithms: my CS&nbsp;300 course planner, now a C++ library built on a prerequisite graph, with loop detection and a semester plan that says when no shorter plan exists. The database layer is [Enhancement Three](#enhancement-three-databases), my CS&nbsp;340 Grazioso Salvare dashboard, rebuilt around a MongoDB server with least-privilege accounts, schema validation, and indexes proven with query plans.

All three began in my [code review video](#code-review). Algorithm design (Outcome&nbsp;3) is strongest in the planner, security (Outcome&nbsp;5) in the dashboard, and engineering practice (Outcome&nbsp;4) in all three, while the video, the READMEs, and the pull requests carry collaboration and communication (Outcomes&nbsp;1 and 2). Each enhancement section below shows what the original did, what changed, and the evidence.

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

- [Enhanced code on GitHub](https://github.com/MichaelJSoto/pirate-agent) (version 2.1.3)
- [Original CS&nbsp;370 notebook and SNHU starter files](https://github.com/MichaelJSoto/pirate-agent/tree/main/original)
- [The eight pull requests that built it](https://github.com/MichaelJSoto/pirate-agent/pulls?q=is%3Apr+is%3Amerged)
- [Changelog](https://github.com/MichaelJSoto/pirate-agent/blob/main/CHANGELOG.md)

**Narrative:** The pirate agent began as my CS&nbsp;370 Project Two in October 2026: one Jupyter notebook in which a deep Q-learning network learns to guide a pirate through an 8 by 8 maze to the treasure from any of its 50 open cells. I chose it because my focus is secure AI software engineering, and this artifact has a neural network at its center. The graded run won from every cell. That score hid a prototype, and my Milestone One code review logged 12 findings against it, two of them bugs in the SNHU starter file.

Refactoring a learning system needs anchors. Before changing any structure, I pinned its behavior with tests, down to the network's exact 8,708 weights, and those tests caught my own mistakes. A starter bug taught a harder lesson. Fixing the broken line was not enough, because the reward function checked for a revisited cell before an invalid move, and only a test of the reward exposed that. I now treat a saved model as code, not data, so a model file must match its SHA-256 before Keras sees it. Three rounds of instructor feedback on comments became the last three pull requests. They gave every function, class, and test a docstring, made a missing one fail the checks, and added inline comments that walk through each step. Outcomes&nbsp;2, 4, and 5 are met, and the maze validator and generator add evidence for Outcome&nbsp;3. Collaboration, Outcome&nbsp;1, stays partly met until another developer reviews the code.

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

- [Enhanced code on GitHub](https://github.com/MichaelJSoto/abcu-course-planner) (version 2.4.4)
- [Original CS&nbsp;300 program and the catalog file SNHU supplied](https://github.com/MichaelJSoto/abcu-course-planner/tree/main/original)
- [The nine pull requests that built it](https://github.com/MichaelJSoto/abcu-course-planner/pulls?q=is%3Apr+is%3Amerged)
- [Benchmark results](https://github.com/MichaelJSoto/abcu-course-planner/blob/main/docs/BENCHMARKS.md)
- [Changelog](https://github.com/MichaelJSoto/abcu-course-planner/blob/main/CHANGELOG.md)

**Narrative:** The planner began as my CS&nbsp;300 Project Two in June 2026: one file that loaded a course catalog into an AVL tree I wrote by hand, listed the courses in order, and showed one course with its direct prerequisites. Its algorithms stopped there. I chose it because CS&nbsp;300 is where Big-O analysis first changed a decision I made, yet I had never measured that decision. My Milestone One code review logged 12 findings against it, and five of them were proven live with small, bad files.

The enhancement states every cost and then checks it. Finding the fewest terms exactly is NP-complete, so the planner pairs a fast greedy plan with a lower bound and reports honestly when the plan may not be the shortest. My biggest lesson was that Big-O predicts the shape of a result, not the winner. A sorted vector beat my tree on three of the four operations, and only insertion, at over 300 times the tree's cost, justified keeping the tree. Comments were checked too. Instructor feedback asked for useful comments, so the last three pull requests put one above every function and test case, rewrote the thin ones, and added inline comments that walk through each step. This work meets Outcomes&nbsp;3, 4, and 5 and adds evidence for Outcome&nbsp;2; Outcome&nbsp;1 is partly met, because no second developer has reviewed the code yet.

## Enhancement Three: Databases

**Artifact:** Grazioso Salvare animal shelter dashboard from CS&nbsp;340, Client/Server Development. A Python and MongoDB application that helps a search and rescue dog trainer find candidates among 10,000 Austin Animal Center records.

**Enhancement:** I rebuilt the CS&nbsp;340 CRUD module and Jupyter notebook into a locked-down MongoDB back end and a standalone Dash dashboard that reads through a read-only account.

- Database logins live only in a file Git ignores, and a test fails if a password or a credentialed connection string reaches a tracked file
- Three custom roles split the work: the dashboard can only read animals, the writer can change animals and append to an audit log it cannot read, and the owner manages accounts and indexes but cannot read a record
- An allowlist query builder accepts only known fields, seven comparison operators, and values of the right type, and the server runs with JavaScript turned off; in CS&nbsp;340, one `$where` filter ran for 26.1 seconds and returned all 10,000 records
- A `$jsonSchema` validator refuses bad records from any client, and an atomic counter gives 120 concurrent creates 120 different record numbers, where CS&nbsp;340 saved 200 records under 32
- Compound indexes chosen by reading query plans cut each rescue search from 9,999 documents examined to 25, 19, and 32, exactly the dogs returned, with their cost in import time and disk space measured
- 254 automated tests run against a real MongoDB server, with logins required, on every push

**Code:**

- [Enhanced code on GitHub](https://github.com/MichaelJSoto/grazioso-salvare-dashboard) (version 2.5.3)
- [Original CS&nbsp;340 files, with the lab password redacted](https://github.com/MichaelJSoto/grazioso-salvare-dashboard/tree/main/original)
- [The nine pull requests that built it](https://github.com/MichaelJSoto/grazioso-salvare-dashboard/pulls?q=is%3Apr+is%3Amerged)
- [Measured evidence](https://github.com/MichaelJSoto/grazioso-salvare-dashboard/blob/main/docs/evidence/README.md)
- [Changelog](https://github.com/MichaelJSoto/grazioso-salvare-dashboard/blob/main/CHANGELOG.md)

**Narrative:** The dashboard began as my CS&nbsp;340 Project Two in August 2026: a Python module that wrapped MongoDB in create, read, update, and delete methods, and a Jupyter notebook that pulled every record into the browser to draw a table, a chart, and a map. It worked. I chose it because its database problems were security problems, and security is the part of software engineering I most want to be known for. My Milestone One code review logged 12 findings against it. The lab password sat in the notebook, and the read method passed any filter to the server, including one that runs JavaScript there.

My biggest lesson was that the database must enforce its own rules. In CS&nbsp;340 every check lived in Python, where any other program could skip it. The schema validator proved the point on its first run by refusing one of the 10,000 rows, an outcome recorded seven weeks before the animal was born. Least privilege taught the same lesson from the other side: my setup command passed every test, then failed on its second real run, because the tests always began with an empty database. Measuring was harder than building, so the evidence counts documents examined rather than timings that drift. Instructor feedback asked for comments a stranger can follow, so every file opens with its intent and decision, inline comments walk through each step, and a test fails when a function or test lacks a docstring. Outcomes&nbsp;3, 4, and 5 are met, and Outcome&nbsp;2 is met for staff and developers alike. Outcome&nbsp;1 is met for Grazioso's decision about which dogs to train, with one gap: no second developer has reviewed the code yet.
