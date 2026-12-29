# ECSP1 · Project Plan

**Academic planning exercise · March 2026**

Portfolio edition of the project documentation. Personal identifiers, private links, diagrams and template guidance have been omitted.


| | |
|:--:|:--:|
| Document | Project Plan for ECSP1 V1.0 |


|  Date:   |  23.3.2026  |


## 1.1 background and starting points

The project is about creation of a PrestaShop-based eCommerce platform. PrestaShop is an open source e-commerce solution. Such a service can be distributed with some amount of modification to other companies who want to sell products online. Service must be fast, reliable, easy to maintain and secure enough for transactions.

## 1.2 Goals and tasks

The goal of this project is to build a eCommerce service that can be sold further with modifications required the further customers. The team has been provided a PrestaShop service as a baseline for the development of the final product.

### What and How

The main task is to containerize PrestaShop and integrate it with MariaDB using Docker Compose. This will allow developers to easily mount their local code into a running container, making real-time changes visible instantly. Additionally, the project will include HTTPS support, authentication mechanisms, and efficient bug tracking to ensure security and stability.

### Vision

The future state includes a fully operational and scalable PrestaShop service running in a containerized environment. This setup will support secure online transactions, easy maintenance, and seamless integrations with payment gateways, ensuring a developer-friendly ecosystem that enhances productivity and deployment efficiency, while providing the best service to customers in their shopping experiences.


## 1.3 Limitations and interfaces

This section defines the limitations and interfaces of the webshop project. This includes specifying external factors that can impact the implementation of the project.

Limitations:

1. **Cloud service availability** As the webstore will be running on CSC's cPouta cloud service, any interruptions to their service are out of our control unless we are to create a backup service to a different server for redundancy's sake.
2. **Technological constraints** As the framework is designated by the assignment, the development of the project is tied to limitations that come with PrestaShop, currently unknown.
3. **Time constraints** As the project has a set starting and ending time over which the time reserved to it is shared with other concurrent coursework, the project features will require prioritization and scaling in relation to the team's experience and technical proficiency.
4. **Resource Limitations** Limitations on hardware, software and human resources will impose constraints to the project scope.

## 1.4 Rights and IPR

The rights and intellectual property (IP) ownership for the deliverables created in this project are determined by the overarching project agreement. Unless otherwise specified in a separate written contract, the following general principles apply:

### Ownership of Deliverables

All custom code, documentation, and configurations developed within the scope of this project belong to the project team or commissioning party as defined in the project agreement. Third-party libraries, frameworks, or plugins (e.g., PrestaShop, Docker images, payment gateway modules) remain subject to their respective open-source or commercial licenses.

### Licensing

Any newly created software components or modifications to existing open-source components will be licensed in a manner consistent with the original licenses (e.g., GPL, MIT), unless otherwise agreed. If a specific open-source or proprietary license is chosen for the project’s deliverables, it will be explicitly stated in the project agreement or final documentation.

### Use of Project Outputs

The commissioning party (or investor) may use the project outputs—such as containerized PrestaShop instances and accompanying scripts—internally or commercially, subject to any third-party license restrictions. The project team retains the right to reference non-confidential portions of the work for portfolio or academic demonstration purposes, unless otherwise restricted by a confidentiality clause.

### Branding and Trademarks

Any branding, trademarks, or service marks used within the project remain the property of their respective owners. The project team does not claim ownership of any external brands integrated into the system.

### Future Modifications

Should the investor or any subsequent party wish to extend, modify, or re-license the project deliverables, such activities must respect the original license terms and any separate agreements in place.

In the event of conflicting interpretations or future changes, an addendum or amendment to the project agreement will clarify the allocation of rights and IPR for all parties involved.

## 1.5 terms and definitions

- PrestaShop: Open source eCommerce platform used as the technical baseline of the project.
- Docker: Container platform used for development and deployment.
- MariaDB: Database system used by the platform.
- Gate: A formal project checkpoint used to review progress.
- Sprint: A two to three-week project iteration.

## 1.6 Risk Management

Project risks are documented and monitored through the GitLab issue tracker and the separate Risk Management document.
The project team reviews identified risks regularly and updates mitigation actions when needed.

* Link to Current RiskList


## 2.1 Internal Team Organization

**Structure of Project Organization as MindMap**

## 2.2 Responsibilities, Resources and decision-making process

The Junior Project Manager is responsible for daily coordination and operational decisions.
Product-related priorities are defined by the Product Owner together with the client representative.
Major scope, budget, and schedule decisions are escalated to the Board.
The Board approves key Gate decisions and reviews overall project progress.

**Project Team/Group and resources as worktime**

>

| Name | Responsibility | Company/Community | Estimated max worktime |
|:-:|:-:|:-:|:-:|
| Assigned | Junior Project Manager | CodeCerub Ltd | 150 h |
| Assigned | Product Owner | CodeCerub Ltd | 140 h |
| Assigned | Lead Developer / Architect | CodeCerub Ltd | 350 h |
| Assigned | Developer | CodeCerub Ltd | 230 h |
| Assigned | Security Testing | CodeCerub Ltd | 150 h |
| Assigned | DevOps Expert | CodeCerub Ltd | 90 h |
| Assigned | Service Design | CodeCerub Ltd | 60 h |
| Assigned | Graphic & UI Design | CodeCerub Ltd | 40 h |
| Assigned | Customer Support | CodeCerub Ltd | 30 h |
| Assigned | Senior Project Manager / Mentor | CodeCerub Ltd | 0 h |
| Assigned | Key Account Manager | CodeCerub Ltd | Support role |

**Board Members**

| Name | Responsibility | Company/Community |
|:-:|:-:|:-:|
| Sponsor | Client / Sponsor / Investor | Client organization |
| Assigned | Junior Project Manager | CodeCerub Ltd |
| Assigned | Product Owner | CodeCerub Ltd |
| Assigned | Key Account Manager | CodeCerub Ltd |
| Assigned | Senior Project Manager / Mentor | CodeCerub Ltd |

### **External Stakeholder Profiles**

| Name | Responsibility | Company/Community |
|:-:|:-:|:-:|
| Business Owners (Merchants) | Future webshop operators | Various Businesses |
| EU Accessibility & Compliance | Regulatory requirements | European Union |
| Open Source Community (PrestaShop) | Platform provider and ecosystem | PrestaShop |
| Future Service Provider (Production) | Potential hosting & operations partner | To be defined |

## 2.3.Project Steps and Financial Objectives

The project follows an incremental development model using Scrum-based sprints.

The financial objective is to complete the project within the estimated total work cost defined in the budget.
All available working hours are allocated to maximize value delivery while staying within resource constraints.

Each Gate acts as a financial and progress checkpoint:
- GATE 0: Initial planning cost approval
- GATE 1: Budget and project plan approval
- GATE 2–4: Cost control and progress validation
- GATE 5: Final delivery and cost realization

Budget tracking is done continuously during the project.

## 2.4.Communication and tracking of project progress

The platform for project management will be GitLab, where all the project files, issues and planning will be held. The team is capable to use the necessary tools for delivering the necessary features for the final product. This includes robot frameworks for testing, Docker as a publishing platform etc.

Updates are frequently published to Team's status update page. This is team's way to report the outer world their progress. The final report of the project will be delivered at the end of the Project.

More information about communication in the Team's Communication Plan.


## 3.1 GANTT

**Recap GANTT using with PlantUML**

### GATES as Gitlab Milestones

---

### **Sprint 0 – GATE 0 – 13.4.2026 – 1.5.2026 **

**Goal:** Project RampUp completed
- Team established
- Roles confirmed
- Initial backlog created
- Project scope clarified

---

### **Sprint 1 – GATE 1 – 4.5.2026 – 22.5.2026**

**Goal:** Planning phase completed
- Project plan finalized
- Cost estimation prepared
- Risks identified
- Approved by Steering Group

---

### **Sprint 2 – 25.5.2026 – 12.6.2026 **

Core platform setup (PrestaShop installation, infrastructure base)

---

### **Sprint 3 – GATE 2 – 15.6.2026 – 3.7.2026**

**Goal:** Mid-review with client
- Core features implemented
- Initial integrations working
- Progress reviewed with client
- Adjustments agreed

---

### **Sprint 4 – 6.7.2026 – 24.7.2026 **

Feature refinement and accessibility improvements

---

### **Sprint 5 – GATE 3 – 27.7.2026 – 14.8.2026 **

**Goal:** Customer demo
- UI demonstration
- Performance review
- Feedback collected

---

### **Sprint 6 – GATE 4 – 17.8.2026 – 4.9.2026 **

**Goal:** Acceptance testing completed
- Security testing finished
- Performance validation
- Critical bugs resolved

---

### **Release Phase – GATE 5 – 7.9.2026 – 18.9.2026**

**Goal:** Service live in production
- Deployment completed
- SLA verification
- Service officially launched

## 3.2 Project preliminary cost estimate (Budget)

* Cost Estimation as EXCEL

# 4. Quality assurance

Quality assurance is implemented through continuous testing, code reviews, and CI/CD automation.

Key quality practices include:
- Automated testing using Robot Framework
- CI/CD pipeline validation for each commit
- Code reviews via GitLab merge requests
- Security testing during later phases
- Performance validation before release

Quality is verified at each Gate and sprint review.

## 4.1 Approval of intermediate and results

Intermediate results are reviewed at the defined Gate points and during sprint reviews.
Final acceptance is performed during the testing and release phases.

**Selected Acceptance Test Cases for End User Validation**

* #121
* #122
* #123
* #124
* #125

## 4.2 Manage changes

Changes to project practices, scope, or priorities are discussed during retrospectives and sprint planning meetings.
Major changes affecting scope, budget, or schedule are escalated to the Board for approval.

## 4.3 Documentation

Documents will be saved and shared in the Team's git-repositories. Base-line is that the people working a feature are also responsible with the documentation of the project. Documentation will be shared in this OPF-page

Documentation will be provided in feature-documents or will be linked there.

## 4.4 Risk management

- Risk list at Risk management page

**Realtime Risk Management Board here:**

## 4.5 Reviewing Policy

Sprint reviews will be done at the end of each Sprint, where issue backlogs will be checked.

## 4.6 Complementary plans for the project plan

- Project Agreement
- Requirement Specification
- Release Plan
- Master Test Plan
- Communication Plan
- Risk management plan
- Other Documentation

## 4.7 Plans for review and updating

The project plan is reviewed and updated when significant changes occur in scope, schedule, resources, or risks.
At minimum, the plan is reviewed at each major Gate.

## 4.8 Project Suspension Criteria

The Right Project Plan also includes the project's suspension criteria.However, these are not used in student projects because projects use a certain number of hours to make a result and the result will be released as it is at the end of the course.


## 5.1 Communication Plan

* Read the communication plan here


## 6.1 Delivery of the end product, introduction

The outcome of the project will be delivered until the deadline as planned with needed documentation.


## 6.3 Official termination of the project

The project officially ends in September 2026, when the planned release phase and final reporting have been completed.

## 6.5 Project Final Report

The project final report summarizes the project outcome, key deliverables, budget estimation, risks, and lessons learned.
