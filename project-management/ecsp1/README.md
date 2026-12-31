# ECSP1: project plan for an e-commerce platform

**Course:** Project Management, JAMK, spring 2026 · **Role:** junior project manager in a course simulation · **Result:** full points

ECSP1 is a planned PrestaShop-based online shop service that could be adapted for several companies. The company, the team
and the client were fictional, and the platform itself was not built.

## Documents

| Document | Content |
|---|---|
| [Project plan](project-plan.md) | Goals, organisation, schedule, gates, budget by sprint, quality assurance |
| [Requirements](requirements.md) | Stakeholders, business and customer needs, functional, performance, security and accessibility requirements |
| [Risk list](risk-list.md) | 12 risks with impact, probability and mitigation |
| [Feature: customer feedback](feature-customer-feedback.md) | One feature in detail: process, user stories, mockup and test cases |

The documents were written on the course's project template. For this copy I removed the template's guidance text, empty
template pages and links to the course's internal GitLab, replaced the names of the fictional team with their roles and
redrew the diagrams.

The rest of this page is a summary.

## Scope

PrestaShop and MariaDB in containers with Docker Compose, HTTPS, authentication and issue tracking. The plan covers the
work from start-up to release, with security testing and acceptance testing before launch.

## Schedule and decision points

```mermaid
gantt
    dateFormat YYYY-MM-DD
    axisFormat %d.%m.
    section Sprints
    Sprint 0 Ramp-up            :2026-04-13, 2026-05-01
    Sprint 1 Planning           :2026-05-04, 2026-05-22
    Sprint 2 Core setup         :2026-05-25, 2026-06-12
    Sprint 3 Features           :2026-06-15, 2026-07-03
    Sprint 4 Refinement         :2026-07-06, 2026-07-24
    Sprint 5 UI and performance :2026-07-27, 2026-08-14
    Sprint 6 Testing and fixes  :2026-08-17, 2026-09-04
    Release                     :2026-09-07, 2026-09-18
```

| Gate | Date | Decision |
|---|---|---|
| 0 | 1 May | Is the team in place and the scope clear? |
| 1 | 22 May | Are the plan, cost estimate and risks approved? |
| 2 | 3 July | Mid-review with the client |
| 3 | 14 August | Customer demo |
| 4 | 4 September | Is acceptance testing complete? |
| 5 | 18 September | Is the service ready for production? |

## Cost estimate

| Role | Hours | EUR/h | Cost (EUR) |
|---|---:|---:|---:|
| Project manager | 150 | 90 | 13,500 |
| Product owner | 140 | 96 | 13,440 |
| Lead developer | 350 | 95 | 33,250 |
| Developer | 230 | 88 | 20,240 |
| Security testing | 150 | 90 | 13,500 |
| DevOps | 90 | 75 | 6,750 |
| Service design | 60 | 77 | 4,620 |
| Graphic and UI design | 40 | 76 | 3,040 |
| Customer support | 30 | 70 | 2,100 |
| **Labour in total** | **1,240** | | **110,440** |
| Other costs | | | 8,400 |
| **Total before VAT** | | | **118,840** |

With 25.5% VAT the total is EUR 149,144.20.

## Main risks

These risks in the [risk list](risk-list.md) were rated highest:

| Risk | Impact | Probability | Mitigation |
|---|---|---|---|
| Technical problems delay the schedule | High | High | Buffer in the schedule, frequent progress checks |
| Payment gateway integration fails | High | Medium | Early testing, an alternative payment method |
| Security vulnerabilities in the platform | High | Medium | Regular audits, vulnerability scanning, secure coding practices |
| Integration with external services causes problems | High | Medium | Early API tests in sandbox environments |
