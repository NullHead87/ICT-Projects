# FEA048: customer feedback integration

[ECSP1 overview](README.md) · [Project plan](project-plan.md) · [Requirements](requirements.md) · [Risk list](risk-list.md) · [Feature: customer feedback](feature-customer-feedback.md)

| | |
|:-:|:-:|
| Feature ID | FEA048 |
| Subsystem the feature is part of | Customer Feedback |
| Responsible person | Kari Jänkälä |
| Status | Specified, not built |

## Description

Customer Feedback Integration provides an easy and accessible way for users to submit feedback directly from the webshop interface.

The feature is planned as a floating feedback button visible on all pages. When clicked, it opens a modal dialog where users can:

- Rate their experience (1–5 stars)
- Write feedback
- Upload screenshots (optional)
- Provide email for follow-up (optional)

The feature is designed to improve product quality, usability, and customer satisfaction by enabling continuous feedback collection.

## Feedback Process in general

```mermaid
stateDiagram-v2
    direction LR
    [*] --> Idle
    Idle --> FormOpened : User clicks the feedback button
    FormOpened --> Submitted : User submits feedback
    Submitted --> Stored : Feedback saved
    Stored --> TeamNotified : Email or Slack
    TeamNotified --> [*]
```

### User stories

* User Story 1: As a user, I want to submit feedback directly from the website or app, so that I can report bugs, suggest improvements, or share my experience easily.
* User Story 2: As a product manager, I want to receive instant notifications when new feedback is submitted, so that I can quickly review and prioritize user concerns
* User Story 3: As a designer, I want to customize the look and fields of the feedback form, so that it matches our brand and collects the most relevant information.
* User Story 4: As a business analyst, I want to categorize and analyze feedback over time, so that I can identify recurring issues and opportunities for improvement
* User Story 5: As a support team member, I want to comment on and assign feedback to the right team members, so that we can resolve issues efficiently and keep users informed
* User Story 6: As a developer, I want to see technical details (like browser, OS, and screenshots) with the feedback, so that I can reproduce and fix bugs more effectively.

### User interface mock-up

![Feedback form mockup](images/feedback-mockup.png)

### Proposed test cases and acceptance criteria

**Functional Test Cases**

* Verify that the feedback button is visible on all intended pages
* Verify that clicking the feedback button opens the feedback form
* Verify that feedback can be submitted successfully
* Verify that the feedback form accepts input in all required fields (e.g., message, email)
* Verify that a confirmation message is shown after submission
* Verify that feedback is received in the admin dashboard or integrated tool (e.g., Slack, email)
* Verify that file attachments (e.g., screenshots) can be uploaded and received
* Verify that the form works on both desktop and mobile devices

**Security Test Cases**

* Verify that the feedback form is protected against invalid or malicious input
* Verify that the feedback form is protected against XSS and injection attacks
* Verify that file uploads are restricted to allowed file types
* Verify that user data is transmitted securely (e.g., via HTTPS)

**Usability Test Cases**

* Verify that the feedback form is accessible (keyboard navigation, screen reader support).
* Verify that the form layout is responsive and user-friendly.
* Verify that error messages are clear and helpful when required fields are missing.

**Integration Test Cases**

* Verify that feedback is correctly pushed to third-party tools (e.g., Jira, Trello, Slack).
* Verify that metadata (browser, OS, URL) is included with the feedback.
* Verify that feedback is categorized/tagged correctly if applicable.

**Analytics & Reporting Test Cases**

* Verify that feedback entries are logged and timestamped.
* Verify that feedback can be filtered and searched in the admin panel.
* Verify that feedback trends can be exported or visualized.
