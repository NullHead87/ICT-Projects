# Project Plan V1.4

| | |
|:--:|:--:|
| Document | Project Plan for ECSP1 V1.0 |
| Author:  |  Kari Jänkälä  |
| Version: | v1.4     |
|  Date:   |  23.3.2026  |

<!-- ![](https://openclipart.org/image/400px/167242) -->

# 1. Project in general

## 1.1 background and starting points

<!-- >Describe the assignment briefly in the form of an introduction.If necessary, a reader will read more closely to the requirement definition document.The aim of the project is to try to combine
There is a need to develop "objects ..." project implemented within the OPF framework TTOS2070 Guideline Institute of Jyväskylä University of Applied Sciences.*
The item is often a wider concept than the actual project to be defined.The item describes in a clear way, often relying on the graphic presentation, what kind of system assembly or activity
is involved in doing something in the project in a project of something sub-assembly / supplement.This is therefore described in the current system and the customer's current approach. -->

The project is about creation of a PrestaShop-based eCommerce platform. PrestaShop is an open source e-commerce solution. Such a service can be distributed with some amount of modification to other companies who want to sell products online. Service must be fast, reliable, easy to maintain and secure enough for transactions.

## 1.2 Goals and tasks

<!-- >This document describes the background, objectives, tasks, phase distribution, resources and organization of the X project.Each step is described separately in connection with the phase division. "
>This may refer to the content definition content
>Defining the most important content of the job in this project;The task of the project is related to the total project described in the project.
>What action is to be developed and how?>
>A vision of a future state
>What is the result of the outcome (concrete)?
>What are the partial or intermediate results?>
>What are people, actors or groups associated with the project project
>This can be accompanied by a stakeholder description or use as a source of claim definition?
*Link to the required material in claim definition -->

The goal of this project is to build a eCommerce service that can be sold further with modifications required the further customers. The team has been provided a PrestaShop service as a baseline for the development of the final product.

### What and How

The main task is to containerize PrestaShop and integrate it with MariaDB using Docker Compose. This will allow developers to easily mount their local code into a running container, making real-time changes visible instantly. Additionally, the project will include HTTPS support, authentication mechanisms, and efficient bug tracking to ensure security and stability.

### Vision

The future state includes a fully operational and scalable PrestaShop service running in a containerized environment. This setup will support secure online transactions, easy maintenance, and seamless integrations with payment gateways, ensuring a developer-friendly ecosystem that enhances productivity and deployment efficiency, while providing the best service to customers in their shopping experiences.

### Features to be delivered.

More info in [Product mind map](https://gitlab.labranet.jamk.fi/en-tt00cd82-k2026/ht1-AG3021/core/-/blob/main/docs/20-Requirement-management/product-mind-map.md?ref_type=heads).

## 1.3 Limitations and interfaces

<!-- >Specifying the task of the project by limiting external parts of the target system or overall project.
>Separately, it is also possible to describe external factors significantly restrictive of performing the task.This also specifies them
>Task cases which are now likely to be associated with the mission at some point, but not
>In the framework of this project, however, it will be implemented.Typical such tasks could be, for example,Operating environment
>Construction and training.Other limits could be, for example, the language used in the software interface. -->

This section defines the limitations and interfaces of the webshop project. This includes specifying external factors that can impact the implementation of the project.

Limitations:

1. **Cloud service availability** As the webstore will be running on CSC's cPouta cloud service, any interruptions to their service are out of our control unless we are to create a backup service to a different server for redundancy's sake.
2. **Technological constraints** As the framework is designated by the assignment, the development of the project is tied to limitations that come with PrestaShop, currently unknown.
3. **Time constraints** As the project has a set starting and ending time over which the time reserved to it is shared with other concurrent coursework, the project features will require prioritization and scaling in relation to the team's experience and technical proficiency.
4. **Resource Limitations** Limitations on hardware, software and human resources will impose constraints to the project scope.

## 1.4 Rights and IPR

<!-- >"The rights of the various parties are defined in the project agreement."Unless a separate agreement has been told about the rights of the job, they must express, for example, in this project plan. -->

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

<!-->Risk management is the process of identifying, assessing, and addressing any financial, 
legal, strategic, and security risks to an organization. It involves analyzing risks' likelihood 
and impact, developing strategies to minimize harm, and monitoring measures' effectiveness 
-->

Project risks are documented and monitored through the GitLab issue tracker and the separate Risk Management document.  
The project team reviews identified risks regularly and updates mitigation actions when needed.

* Link to Current [RiskList](./risk-management.md)

# 2. Project organization

## 2.1 Internal Team Organization

<!-- > Who belongs to the project organization?Does the project group / team have other operators?
> Project Group Instruments and Client Representatives.The organizational chart is presented in the appendix or in the description below. -->

**Structure of Project Organization as MindMap**

```plantuml
@startmindmap
+[#cornflowerblue] ECSP1 Project

++[#lightblue] Project Management
+++[#lightblue] Kari Jänkälä (Junior Project Manager)
+++[#lightblue] Maarit Pitkäniemi (Product Owner)
+++[#lightblue] Arnold "Juggernaut" Suksi (Senior Project Manager / Mentor)

++[#lightgreen] Development
+++[#lightgreen] Kari "Cake" Kettunen (Lead Developer)
+++[#lightgreen] Kauno Koivisto (Developer)

++[#red] Security
+++[#red] DevOps / Infrastructure Security
++++[#red] Reino "Stackker" Kasa (DevOps expert)
+++[#red] Security Testing
++++[#red] Mauno Kara (Security testing)
+++[#red] Secure Development
++++[#red] Kari "Cake" Kettunen (Lead developer)
++++[#red] Kauno Koivisto (Developer)

++[#orchid] UX & Service Design
+++[#orchid] Purho "Grapizza" Kekkonen (Graphic & UI design)
+++[#orchid] Maija Keskinen (Service design)

++[#hotpink] Support
+++[#hotpink] Heikki Halipula (Customer support)

++[#gold] Customer & Business
+++[#gold] Mirva "MForce" Porkka (Key Account Manager)

--[#beige] Stakeholders
---[#beige] Olli Santsila (Investor / Client)
---[#beige] Santsila Invest Oy
---[#beige] Business Owners (future clients)
---[#beige] Mentors / Instructors
@endmindmap
```




## 2.2 Responsibilities, Resources and decision-making process

<!-- >This includes the responsibilities of all project organizations (eg management team, project manager, secretary, group,> supervisors) and the decision-making process (eg, the project manager prepares and presents the management team to decide ...) -->

The Junior Project Manager is responsible for daily coordination and operational decisions. 
Product-related priorities are defined by the Product Owner together with the client representative. 
Major scope, budget, and schedule decisions are escalated to the Board. 
The Board approves key Gate decisions and reviews overall project progress.

**Project Team/Group and resources as worktime**

<!-- Who are you team and most nearest stkaholders?-->>


| Name | Responsibility | Company/Community | Estimated max worktime |
|:-:|:-:|:-:|:-:|
| Kari Jänkälä | Junior Project Manager | CodeCerub Ltd | 150 h |
| Maarit Pitkäniemi | Product Owner | CodeCerub Ltd | 140 h |
| Kari "Cake" Kettunen | Lead Developer / Architect | CodeCerub Ltd | 350 h |
| Kauno Koivisto | Developer | CodeCerub Ltd | 230 h |
| Mauno Kara | Security Testing | CodeCerub Ltd | 150 h |
| Reino "Stackker" Kasa | DevOps Expert | CodeCerub Ltd | 90 h |
| Maija Keskinen | Service Design | CodeCerub Ltd | 60 h |
| Purho "Grapizza" Kekkonen | Graphic & UI Design | CodeCerub Ltd | 40 h |
| Heikki Halipula | Customer Support | CodeCerub Ltd | 30 h |
| Arnold "Juggernaut" Suksi | Senior Project Manager / Mentor | CodeCerub Ltd | 0 h |
| Mirva "MForce" Porkka | Key Account Manager | CodeCerub Ltd | Support role |

<!-- >"The project team performs the tasks set by the Management Team for the project within the scope of the available resources.> During the project, the roles of the master and the secretary of the group circulate within the group so that each member of the group works> once in either role. " -->

**Board Members**



<!-- > "The management team constitutes elected representatives of the project group, instructors and the client.Other persons, such as experts, may also be invited to meet the management team meetings.The configuration of the management team is presented> in Annex to the Project Agreement <x>. " -->

| Name | Responsibility | Company/Community |
|:-:|:-:|:-:|
| Olli Santsila | Client / Sponsor / Investor | Santsila Invest Oy |
| Kari Jänkälä | Junior Project Manager | CodeCerub Ltd |
| Maarit Pitkäniemi | Product Owner | CodeCerub Ltd |
| Mirva "MForce" Porkka | Key Account Manager | CodeCerub Ltd |
| Arnold "Juggernaut" Suksi | Senior Project Manager / Mentor | CodeCerub Ltd |

### **External Stakeholder Profiles**

<!-- > Who are most important stakeholders linked with our project?  <-->

| Name | Responsibility | Company/Community |
|:-:|:-:|:-:|
| Business Owners (Merchants) | Future webshop operators | Various Businesses |
| EU Accessibility & Compliance | Regulatory requirements | European Union |
| Open Source Community (PrestaShop) | Platform provider and ecosystem | PrestaShop |
| Future Service Provider (Production) | Potential hosting & operations partner | To be defined |

## 2.3.Project Steps and Financial Objectives

<!-- >Task cases, bidding and phasening, intermediate results, schedules and resource plans, budget -->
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

<!-- > Getting Started, Workspaces and Communications, Packaging Policy and Connection, Reporting, Reporting and Information, Project Folder -->

The platform for project management will be GitLab, where all the project files, issues and planning will be held. The team is capable to use the necessary tools for delivering the necessary features for the final product. This includes robot frameworks for testing, Docker as a publishing platform etc.

Updates are frequently published to [Team's status update page](../00-Current-status/current-status.md). This is team's way to report the outer world their progress. The final report of the project will be delivered at the end of the Project.

More information about communication in the Team's [Communication Plan](../10-Project-management/communication-plan.md).

# 3. Project schedule and Gate points

## 3.1 GANTT 


<!-- >The progress of the project can be described as a ns.With a Gantt chart.It can be used to show the progress of different phases with a timeline, while showing the critical points associated with different tasks. -->

**Recap GANTT using with PlantUML**

```plantuml
@startgantt
Project starts the 2026-04-13

[Sprint 00 - RampUp] starts 2026-04-13 and ends 2026-05-01
[Sprint 01 - Planning] starts 2026-05-04 and ends 2026-05-22
[Sprint 02 - Core setup] starts 2026-05-25 and ends 2026-06-12
[Sprint 03 - Feature development] starts 2026-06-15 and ends 2026-07-03
[Sprint 04 - Feature refinement] starts 2026-07-06 and ends 2026-07-24
[Sprint 05 - UI & Performance] starts 2026-07-27 and ends 2026-08-14
[Sprint 06 - Testing & Fixing] starts 2026-08-17 and ends 2026-09-04
[Release preparation] starts 2026-09-07 and ends 2026-09-18

[GATE 0 - RampUp completed] starts 2026-05-01 and ends 2026-05-01
[GATE 1 - Plan approved] starts 2026-05-22 and ends 2026-05-22
[GATE 2 - Mid-review with client] starts 2026-07-03 and ends 2026-07-03
[GATE 3 - Customer demo] starts 2026-08-14 and ends 2026-08-14
[GATE 4 - Acceptance testing completed] starts 2026-09-04 and ends 2026-09-04
[GATE 5 - Service live in production] starts 2026-09-18 and ends 2026-09-18
@endgantt
```

<!-- >The partition of the project refers to the distribution of the project to clear sub-assemblies and similar executions (subprojects, phases, tasks and tasks). >> The progress of research and development projects is characterized by the formation of the outcome and the step of focusing the Gate by step. The partition of the project should be based on this starting point (also applies to>> IT Institute's student projects).

>The project life cycle can be divided into different types of phases. At each stage, certain products are produced, such as a statement, plans, prototype, device, etc. to the end of each stage to complete evaluation, acceptance or review. The software project is typically divided into seven steps: establishment, pre-study, analysis, design, implementation, testing and quitting. Sometimes a preliminary study has its own project, sometimes analysis is included in design, etc. Testing may not necessarily have its own phase, but is included in all stages. Often proceeded incrementally, ie first planned and implemented one thing in its entirety before proceeding to the next issue. There is no single "correct" phase distribution, but if the commissioner has its own method and related templates, both student projects are primarily used. More often, agile application development is used, that is, the software is made in 1-4 weeks sprints.

>What are the Gates / steps of the project? (A brief description for each)> <What results for each step is generated? > -->

### GATES as Gitlab Milestones

<!-- The next step is each step, the time resources and results they require in briefly.The steps and their tasks are described in more detail in the phase plans.The ongoing phase of the current stage should be known precisely who is doing and how much work to perform this step.Later phases work estimates can be made at an early stage at a rough level, which is then refined to a detailed level of the project.This happens at the end of each phase to be designed in more detail the next step.

Note: The following are the startup and ending steps.Of all the phases of the project, their duration and workloads, the so-called Gantt chart (attached), which also shows the interdependencies between the steps and the main easses (e.g., the management team meeting date of the management team). -->


---

### **[Sprint 0 – GATE 0 – 13.4.2026 – 1.5.2026 ](https://gitlab.labranet.jamk.fi/en-tt00cd82-k2026/ht1-AG3021/core/-/milestones/1#tab-issues)**

**Goal:** Project RampUp completed  
- Team established  
- Roles confirmed  
- Initial backlog created  
- Project scope clarified  

---

### **[Sprint 1 – GATE 1 – 4.5.2026 – 22.5.2026](https://gitlab.labranet.jamk.fi/en-tt00cd82-k2026/ht1-AG3021/core/-/milestones/2#tab-issues)** 

**Goal:** Planning phase completed  
- Project plan finalized  
- Cost estimation prepared  
- Risks identified  
- Approved by Steering Group 

---

### **[Sprint 2 – 25.5.2026 – 12.6.2026 ](https://gitlab.labranet.jamk.fi/en-tt00cd82-k2026/ht1-AG3021/core/-/milestones/18#tab-issues)**

Core platform setup (PrestaShop installation, infrastructure base)

---

### **[Sprint 3 – GATE 2 – 15.6.2026 – 3.7.2026](https://gitlab.labranet.jamk.fi/en-tt00cd82-k2026/ht1-AG3021/core/-/milestones/19#tab-issues)**

**Goal:** Mid-review with client  
- Core features implemented  
- Initial integrations working  
- Progress reviewed with client  
- Adjustments agreed  

---

### **[Sprint 4 – 6.7.2026 – 24.7.2026 ](https://gitlab.labranet.jamk.fi/en-tt00cd82-k2026/ht1-AG3021/core/-/milestones/20#tab-issues)**

Feature refinement and accessibility improvements

---

### **[Sprint 5 – GATE 3 – 27.7.2026 – 14.8.2026 ](https://gitlab.labranet.jamk.fi/en-tt00cd82-k2026/ht1-AG3021/core/-/milestones/21#tab-issues)**

**Goal:** Customer demo  
- UI demonstration  
- Performance review  
- Feedback collected  

---

### **[Sprint 6 – GATE 4 – 17.8.2026 – 4.9.2026 ](https://gitlab.labranet.jamk.fi/en-tt00cd82-k2026/ht1-AG3021/core/-/milestones/22#tab-issues)**

**Goal:** Acceptance testing completed  
- Security testing finished  
- Performance validation  
- Critical bugs resolved  

---

### **[Release Phase – GATE 5 – 7.9.2026 – 18.9.2026](https://gitlab.labranet.jamk.fi/en-tt00cd82-k2026/ht1-AG3021/core/-/milestones/23#tab-issues)**

**Goal:** Service live in production  
- Deployment completed  
- SLA verification  
- Service officially launched  


## 3.2 Project preliminary cost estimate (Budget)
 

![](excel-ecsp1.png)

* [Cost Estimation as EXCEL](budjetti-ecsp1.xlsx)

# 4. Quality assurance

<!-- > Working methods, instruments, instructions and standards applicable in the project
> This section lists all the methods, tools and standards to be used in version numbers. Often the commissioner has a method of complying with the project team. The client can also determine the appellants to be followed. Otherwise, the project team will tailor the model approved by the IT Institute's template for themselves and approved by the client. The course sets certain requirements for project monitoring tools and reporting that should be taken into account. However, the course does not forced a certain way to use tools, so there is a need to make a plan for this. The basics of information and version management of the project must be clarified so that all project stakeholders know the location of the latest versions of the documents. From the project plan and all other key documents of the project will become several versions that need to be added to the history history to monitor the development of the project afterwards. If a single device or software rises to the critical position of the project's implementation, it is good to designate this person who knows the person who knows. From the device or software group best. Here's a list of things that you should design and document:##  -->

Quality assurance is implemented through continuous testing, code reviews, and CI/CD automation.

Key quality practices include:
- Automated testing using Robot Framework
- CI/CD pipeline validation for each commit
- Code reviews via GitLab merge requests
- Security testing during later phases
- Performance validation before release

Quality is verified at each Gate and sprint review.

## 4.1 Approval of intermediate and results

<!-- > This will record the approval procedure, which is agreed on the project. -->

Intermediate results are reviewed at the defined Gate points and during sprint reviews. 
Final acceptance is performed during the testing and release phases.


**Selected Acceptance Test Cases for End User Validation**

* #121
* #122
* #123
* #124
* #125



## 4.2 Manage changes

<!-- > Describe a change management procedure for project practices or changes related to the project's results. -->

Changes to project practices, scope, or priorities are discussed during retrospectives and sprint planning meetings. 
Major changes affecting scope, budget, or schedule are escalated to the Board for approval.

## 4.3 Documentation

<!-- > Bookmark where documents are saved / archived how they are shared and who is responsible for different documents. -->

Documents will be saved and shared in the Team's git-repositories. Base-line is that the people working a feature are also responsible with the documentation of the project. Documentation will be shared in this OPF-page

Documentation will be provided in feature-documents or will be linked there.

## 4.4 Risk management

- Risk list at [Risk management](../10-Project-management/risk-management.md) page

**Realtime Risk Management Board here:**

* [Realtime risklist link](https://gitlab.labranet.jamk.fi/en-tt00cd82-k2026/ht1-AG3021/core/-/milestones/9#tab-issues)


## 4.5 Reviewing Policy

<!-- >Lishes and provisionally scheduled on the project's performance review on the basis of the drawn up implementation plan.The list of reviews is presented, the preliminary time, the issues, participants and practices for the delivery of the reviewing material (what, when, how). -->

Sprint reviews will be done at the end of each Sprint, where issue backlogs will be checked.

## 4.6 Complementary plans for the project plan

<!-- > This paragraph mentions what complementary plans are available or will be made within the project (e.g., a communication, risk management, testing and deployment plan). -->

- [Project Agreement](../10-Project-management/project-contract.md)
- [Requirement Specification](../20-Requirement-management/short-requirement-specification.md)
- [Release Plan](../40-Release-management/release-plan.md)
- [Master Test Plan](../50-Test-management/master-test-plan.md)
- [Communication Plan](../10-Project-management/communication-plan.md)
- [Risk management plan](../10-Project-management/risk-management.md)
- [Other Documentation]()

## 4.7 Plans for review and updating

The project plan is reviewed and updated when significant changes occur in scope, schedule, resources, or risks. 
At minimum, the plan is reviewed at each major Gate.

## 4.8 Project Suspension Criteria

The Right Project Plan also includes the project's suspension criteria.However, these are not used in student projects because projects use a certain number of hours to make a result and the result will be released as it is at the end of the course.

# 5. Communication and tracking of project progression (communication plan)

## 5.1 Communication Plan

* [Read the communication plan here](./communication-plan.md)

# 6. The end of the project

## 6.1 Delivery of the end product, introduction

<!-- > The final product of the project should also be documented at a sensible level. As part of the final product may be the introduction to the customer and possibly installation or commissioning service. If the role of education for the project is considerable (for example, software users have not been involved in the project and do not know how the system works) will include a plan to attach a plan to the customer's training. In addition, if necessary, the project plan also includes an installation plan and a deployment plan. -->

The outcome of the project will be delivered until the deadline as planned with needed documentation.

## 6.2 Taxation of the project produced by the project, archiving and retention period

<!-- > "The disadvantaged part of the document group documentation is stored in the X system"
> With the assistant, you may be able to agree on which documents can be left to the next projects.
> Typically, different plans and final report are in the most appropriate part of such documents. -->

## 6.3 Official termination of the project

The project officially ends in September 2026, when the planned release phase and final reporting have been completed.

## 6.4 Termination

<!-- > Generally, the projects will be decided on a joint closure seminar.Participants and time are recorded. -->

- In Finland project team can arrange Sauna-event :)

## 6.5 Project Final Report

The project final report summarizes the project outcome, key deliverables, budget estimation, risks, and lessons learned.
