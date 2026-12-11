---
videoId: "dhlpFrzDyoU"
title: "Ship More as a Team of One with Kiro Crew"
channel: "AI Engineer"
published: 2026-12-11
speakers:
  - "Doug Clauson (Principal PMT, Kiro)"
event: "AI Engineer Code Summit"
url: "https://www.youtube.com/watch?v=dhlpFrzDyoU"
---

# Ship More as a Team of One with Kiro Crew[^source]

[^source]: Doug Clauson (Principal PMT, Kiro), "Ship More as a Team of One with Kiro Crew," AI Engineer (AI Engineer Code Summit), 2026-12-11, YouTube video, https://www.youtube.com/watch?v=dhlpFrzDyoU.

## Summary

In this talk from the AI Engineer Code Summit, Doug Clauson (Principal PMT at Kiro) addresses why many software engineering teams fail to achieve massive productivity gains from AI agents. When teams simply bolt AI onto legacy workflows, they typically see modest 1.1x–1.2x gains. However, frontier teams at Amazon that fundamentally altered their development processes achieved a median 4.5x improvement, with top teams reaching over 10x velocity.

Clauson details how Kiro Crew evolved through five distinct stages—from single interactive terminal sessions to 'Ultra Mode,' where an orchestrator agent manages up to 50+ concurrent worker agents. He outlines four core operational lessons for running high-velocity AI software factories: automated comprehensive testing, automated multi-perspective code reviews with binary gating, teaching agents to subtract over-engineered code, and post-merge automated release and security verification.

## The AI Productivity Disconnect

- ([00:13](https://youtu.be/dhlpFrzDyoU?t=13)) Most development teams raise their hands indicating they are not getting the expected value out of AI agents.
- ([00:30](https://youtu.be/dhlpFrzDyoU?t=30)) Initial attempts at integrating AI into legacy software workflows yielded only modest 1.1x to 1.2x (10% to 20%) productivity increases because teams simply bolted AI code generation onto existing processes without altering how work was structured.
- ([01:20](https://youtu.be/dhlpFrzDyoU?t=80)) An Amazon internal study published in June revealed that frontier teams who restructured their workflow around AI saw a median 4.5x gain in normalized deployment velocity against historical baselines, with top-performing teams exceeding 10x+ productivity gains.
- ([02:09](https://youtu.be/dhlpFrzDyoU?t=129)) Product managers are frequently asked two core questions: 'What are you shipping next?' and 'Are we doing this right?' — the latter reflecting team anxieties about hitting local maxima.

## Overview of Kiro and Kiro Crew

- ([03:10](https://youtu.be/dhlpFrzDyoU?t=190)) Kiro is an agentic software development system offering IDE, CLI, Web, and Mobile interfaces that supports model integration across Anthropic, OpenAI, and open-weight models.
- ([04:00](https://youtu.be/dhlpFrzDyoU?t=240)) Kiro Crew is an open-source multi-agent extension originally developed internally at Amazon that scaled to over 40,000 internal users in under two months.
- ([04:40](https://youtu.be/dhlpFrzDyoU?t=280)) Since launching externally on August 4th, Kiro Crew has accumulated over 16,500 merged PRs, averaging 3,343 PRs merged per week across 330+ contributors.
- ([06:10](https://youtu.be/dhlpFrzDyoU?t=370)) Only ~10% (1 in 10) of merged PRs represent brand new features; the remaining 90% consist of unit/integration tests, bug fixes, and papercut UI/UX refinements.

## Five Stages of Workflow Evolution to Ultra Mode

- ([06:50](https://youtu.be/dhlpFrzDyoU?t=410)) Stage 1 (One Session): Interactive turn-taking between a single developer and agent; limited by human reading speed.
- ([07:20](https://youtu.be/dhlpFrzDyoU?t=440)) Stage 2 (Parallel Sessions): Running 2-3 local agent sessions in parallel, where the human remains the primary bottleneck and feedback loop.
- ([07:45](https://youtu.be/dhlpFrzDyoU?t=465)) Stage 3 (Memory and Schedules): Moving agents off local laptops to remote, always-on cloud instances with persistent memory and cron schedules (scaling to 10-20 sessions per developer).
- ([08:38](https://youtu.be/dhlpFrzDyoU?t=518)) Stage 4 (Fixed Pipeline): Implementing assembly line pipelines (Triage -> Implement -> Review -> Merge). Breaks down when non-standard tasks stall the pipeline, capping out around 20-40 sessions.
- ([09:39](https://youtu.be/dhlpFrzDyoU?t=579)) Stage 5 (Ultra Mode): An orchestrator agent dynamically manages up to 50+ concurrent worker agents—defining goals, spawning tasks, monitoring execution, resolving blocks, and evaluating output quality.

## Four Lessons for High-Velocity Agentic Shipping

- ([11:20](https://youtu.be/dhlpFrzDyoU?t=680)) Lesson 1 - Test Everything: Humans cannot review every line of generated code, but automated test suites can execute on all changes. Kiro Crew allocates ~20% of compute and engineering effort to continuous tests and checks.
- ([12:14](https://youtu.be/dhlpFrzDyoU?t=734)) Lesson 2 - Review Has to Change: Replaced manual code reviews with 6 automated specialized AI reviewers (2 Code Reviewers on different model families to avoid model blind spots, Design review for structural fit, First Principles review, UX screenshot review, and Security scope review). Reviewers issue a binary pass/fail verdict (red/green).
- ([14:32](https://youtu.be/dhlpFrzDyoU?t=872)) If reviews fail, a dedicated 'prepare-pr' skill agent automatically pulls feedback, applies fixes, and re-pushes the PR.
- ([14:41](https://youtu.be/dhlpFrzDyoU?t=881)) Lesson 3 - Teach It to Subtract: Unchecked AI agents tend to over-engineer and bloat codebases. Retrospective agents regularly analyze convergence and prune unnecessary code, while strict roadmap feature tiering prevents scope creep.
- ([15:43](https://youtu.be/dhlpFrzDyoU?t=943)) Lesson 4 - Keep Checking: Merging a PR is not the final gate. A Release Gate agent pulls the repo, installs dependencies, builds the app, and validates core end-to-end user flows alongside hourly, daily, and continuous pen-testing agents.

## Conclusion & Workshop Resources

- ([16:20](https://youtu.be/dhlpFrzDyoU?t=980)) The core bottleneck in agentic engineering is not LLM generation speed, but human workflow constraints (attention spans, laptop closures, rigid pipelines, and endless human code review loops).
- ([17:50](https://youtu.be/dhlpFrzDyoU?t=1070)) A QR code and link (github.com/aws-samples/kiro-crew-workshop) are provided for developers to build their own automated software factory using Kiro Crew.

## Key Claims

- Bolting AI tools directly onto existing traditional engineering processes yields minimal productivity increases (1.1x to 1.2x).
- Restructuring engineering processes around remote agent orchestrators enables median velocity improvements of 4.5x, scaling up to 10x+.
- Human code review is a primary bottleneck in high-velocity AI engineering; shifting to multi-perspective automated AI reviewers with binary verdicts resolves review deadlocks.
- 90% of PR volume in a mature agentic setup is non-feature work, such as test generation, bug fixes, and minor UI papercut repairs.
- AI software development systems must explicitly implement codebase subtraction mechanisms to counter the inherent bias of LLMs toward code bloat and over-engineering.

## Terms & Concepts

- **Kiro Crew**: An open-source multi-agent extension built on top of Kiro CLI designed to orchestrate complex software development workflows across multiple concurrent AI agents.
- **Ultra Mode**: An orchestrator mode in Kiro Crew where a high-level manager agent monitors and coordinates up to 50+ worker agent sessions concurrently.
- **Release Gate**: An automated post-merge step where an agent clones the repository, compiles the application, runs end-to-end tests, and verifies user flows prior to deployment.
- **prepare-pr Skill**: A Kiro agent capability that intercepts PR review feedback, automatically implements suggested changes, and re-submits the pull request.

## Candidate Topics

- AI-Assisted Software Engineering
- Multi-Agent Systems
- Kiro Crew
- Software Development Velocity
- Automated Code Review
- Agentic Workflows
