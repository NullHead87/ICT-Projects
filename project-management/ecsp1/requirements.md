# Requirement specification

[ECSP1 overview](README.md) · [Project plan](project-plan.md) · [Requirements](requirements.md) · [Risk list](risk-list.md) · [Feature: customer feedback](feature-customer-feedback.md)

| | |
|:-:|:-:|
| Document | Requirement Specification |
| Specification name: | Requirement Specification ECSP1 eCommerce Platform |
| Author | Kari Jänkälä |
| Version: | 1.0 |
| Date: | 23.3.2026 |

## Introduction

ECSP1 (eCommerce Server Platform V1.0) is a dynamic eCommerce platform built to provide [PrestaShop](https://prestashop.com) as a service. It is designed to provide businesses with a seamless online selling experience. The platform offers customizable storefronts, secure transactions, and efficient order management. The project aims to develop a functional and user-friendly eCommerce platform system that supports businesses in scaling their online operations effectively. The development team works together to ensure the robustness and security of the platform.

## Primary stakeholders

The primary stakeholders for ECSP1 are online businesses and retailers  (Business owners) looking for a secure, scalable, and easy-to-use eCommerce platform. This solution caters to businesses that require customizable storefronts, reliable order processing, and secure transaction management.

## Short description of service/solution

ECSP1 is a **robust and scalable** eCommerce platform built on **PrestaShop** to empower businesses in the digital marketplace. The solution offers:

- **Customizable Storefronts** – Businesses can personalize their online presence.
- **Secure Transactions** – Integrated security measures protect user data and payments.
- **Efficient Order Management** – Streamlined processing for a smooth shopping experience.
- **Scalability** – Designed to support growing businesses with expanding needs.

### Target Users

- End Users who would like to use eCommerce services to buy products
- Business Owners who would like to sell products in internet by using feasible solution
- Small to medium-sized businesses seeking an online sales solution.
- Entrepreneurs launching new eCommerce ventures.
- Enterprises requiring a scalable platform for high-volume transactions.

### General Stakeholders

- **Investor**
- **Business Owners**
- **Customers purchasing from the platform -> End Users**
- **Platform Development Team** (responsible for updates and security)
- **Integration Service Providers** ensuring smooth transactions and external support services for platform

## Business Requirements / Needs

The platform must meet several business requirements to ensure success:

| **ReqID** | **Description** | **Rationale** |
|:-:|:-:|:-:|
| BUSINESS-REQ-01 | Implement user-friendly interface. Design a intuitive and seamless registration and login process that minimizes friction for users | A user-friendly interface enhances the overall user experience, making it easier for users to interact with the system. An intuitive registration and login process reduces barriers to entry, encouraging more users to sign up and use the platform.|
| BUSINESS-REQ-10     | Minimize the risk of data breaches and unauthorized access to sensitive information  | Protecting sensitive information is crucial for maintaining user trust and complying with data protection regulations. Minimizing the risk of data breaches helps prevent financial losses, legal issues, and damage to the company's reputation. |
| BUSINESS-REQ-11 | Maintain a secure and reliable operating environment for all users| A secure and reliable operating environment ensures that users can access the system without interruptions or security concerns. This stability is essential for user satisfaction and retention.|
| BUSINESS-REQ-12     | Improve user trust and confidence in the system's security | Building user trust and confidence in the system's security measures encourages users to engage more with the platform and share sensitive information, knowing it is protected. |
| BUSINESS-REQ-31 | Ensure the reliability and availability of customer PrestaShop instances with minimal downtime |  High reliability and availability of PrestaShop instances are critical for business continuity and customer satisfaction. Minimizing downtime ensures that customers can consistently access their online stores, leading to better sales and user experience. |
| BUSINESS-REQ-33 | Enable seamless integration of PrestaShop instances with other business applications and services | Seamless integration with other business applications and services enhances the functionality and efficiency of PrestaShop instances. It allows businesses to streamline operations, improve data flow, and provide a more comprehensive service to their customers. |
| BUSINESS-REQ-61 | Ensure comprehensive testing of all user interfaces (frontend and backend) |  Comprehensive testing of user interfaces helps identify and fix issues before they affect users. This ensures a smooth and error-free experience, which is crucial for user satisfaction and system reliability. |
| BUSINESS-REQ-63 | Integrate testing into the continuous integration/continuous delivery (CI/CD) pipeline  |  Integrating testing into the CI/CD pipeline allows for automated and continuous testing of the system. This helps catch issues early in the development process, reducing the time and cost of fixing bugs and ensuring a higher quality product. |
| BUSINESS-REQ-64 | Generate clear and concise test reports with detailed results and metrics |  Clear and concise test reports provide valuable insights into the system's performance and quality. Detailed results and metrics help stakeholders make informed decisions and prioritize improvements. |
## Service Stakeholder Profiles

| **ID**| Stakeholder/Profile | Description | Motivation/Rationale |
|:-:|:-:|:-:|:-:|
| PROF1 | Business Owner | A merchant or company representative who wants to use the platform to sell products online | Business growth and revenue |
| PROF2  |  End User / Customer |  A person who buys products from an online store built on the platform | Easy and secure shopping experience |
| PROF3 | Administrator | Person responsible for system administration, configuration, and operational support | Reliable service operation |
| PROF4 | Product Owner | Person responsible for defining priorities and aligning business needs with development | Business value and feature prioritization |

## Service Stakeholder Map

The diagram shows the stakeholders who use the service or benefit from it.

```mermaid
flowchart LR
    BO[Business owner] -->|operates store| E((ECSP1 service))
    EU[End user] -->|buys products| E
    AD[Administrator] -->|manages system| E
    PO[Product owner] -->|defines priorities| E
    PP[Payment provider] -->|payment integration| E
    HP[Hosting provider] -->|hosting services| E
```

## End User / stories as background information

Understanding potential users helps design the service effectively. Customer stories provide insights into how users interact with the platform.

**Platform customers**

* Annukka Rosenleh (End User), a grandmother, wants to buy a Lego toy for her grandson. She logs onto ECSP1, browses the toy category, and selects a product. She reads customer reviews, applies a discount code, and completes the transaction using PayPal. She tracks the delivery status through the platform and receives her package on time, ensuring a satisfying shopping experience.

* Rami Nieminen [Business Owner], a small business owner, is looking for a platform to sell his handmade leather products. He signs up for ECSP1, customizes his storefront, and integrates local payment options. Within weeks, his sales increase due to the platform’s SEO optimization and secure checkout process.

## Customer / End User Requirements/Needs

| ReqID | Description |
|:-:|:-:|
| CUSTOMER-REQ-0001 | As a End User, I want to use Gmail authentication for easy login. |
| CUSTOMER-REQ-0002 | As a End User, I need to track my order status in real-time.      |
| CUSTOMER-REQ-0003 | As a Business Owner, I want an intuitive dashboard to track sales and inventory. |
| CUSTOMER-REQ-0004 |  As a End User, I expect secure checkout with selected payment Gateway |
| CUSTOMER-REQ-0005 | As an End User, I want the service to load quickly on both desktop and mobile devices. |
| CUSTOMER-REQ-0006 | As a Business Owner, I want to manage products and inventory easily. |
| CUSTOMER-REQ-0007 | As an End User, I want clear order confirmation and delivery tracking. |
| CUSTOMER-REQ-0008 | As a Business Owner, I want to collect customer feedback to improve the service. |

## Selected Customer's Journey Paths

The following diagram illustrates the typical journey of a end user on ECSP1, from browsing products to tracking their order. Each step represents a key phase in the user experience, ensuring a smooth and seamless purchasing process.

```mermaid
stateDiagram-v2
    direction LR
    [*] --> Browsing
    Browsing --> AddingToCart : Selects items
    AddingToCart --> Checkout : Proceeds to payment
    Checkout --> PaymentProcessing : Enters payment details
    PaymentProcessing --> OrderConfirmation : Order successful
    OrderConfirmation --> Tracking : Follows delivery
    Tracking --> Feedback : Gives feedback
    Feedback --> [*]
```

## Selected use cases

| End user | Admin user |
|---|---|
| UC1 Log in to the platform | UC11 Process order |
| UC2 Place order | UC12 Update order status |
| UC3 Register | UC13 Cancel order |
| UC4 View order status | UC14 Generate sales report |
| UC5 Select payment method | UC15 View analytics dashboard |

## Mockup: customer feedback (FEA048)

The mockup for the customer feedback feature has been designed using Figma.

It represents the feedback modal that allows users to:
- Rate the service
- Submit written feedback
- Upload screenshots
- Provide contact information

![Feedback form with a star rating, a text field, an optional screenshot and an optional email address](images/feedback-mockup.png)

The feature is described in [FEA048](feature-customer-feedback.md).

## System Requirements

| RequirementsID | Description |
| :-: |:-: |
| SYSTEM-HW-REQ-0002 | The main services must be at least duplicated N + 1 |
| SYSTEM-HW-REQ-0003 | Server memory capacity> 16GB |
| SYSTEM-HW-REQ-0004 | Intel / AMD x64 processor |
| SYSTEM-HW-REQ-0005 | The service must support Docker-based deployment |
| SYSTEM-HW-REQ-0006 | The database service must be compatible with MariaDB |
| SYSTEM-HW-REQ-0007 | The system must support HTTPS in production |
| SYSTEM-HW-REQ-0008 | The service must support automated backup and recovery procedures |

### Constraints and standards that affect on service design

| ConstReqId  | Description |
|:-:|:-:|
| CONSTRAINT-REQ-S001 | The service and personal data processing must comply with GDPR requirements. |
| CONSTRAINT-REQ-S002 | The platform must support EU accessibility requirements. |
| CONSTRAINT-REQ-S003 | The technical baseline must remain based on PrestaShop as required by the client. |
| CONSTRAINT-REQ-S004 | The service must be hosted within an environment that supports secure production operation. |

### Main features

Priorities: P1 mandatory, P3 required, P5 nice to have.

| Feature | Priority | Description |
|:-:|:-:|:-:|
| FEA002 | P1 | Secure payment process |
| FEA003 | P3 | User registration and authentication |
| FEA010 | P3 | Security notifications and monitoring |
| FEA021 | P3 | Deployment and rollback support |
| FEA031 | P1 | Easy online store setup |
| FEA181 | P5 | Extended analytics and reporting |

## Functional Requirements (In General level)

| ReqID  | Description | Feature/Domain |
|:-:|:-|:-:|
| FUNC-REQ-C0001 | User is able to pay with VISA | FEA004 |
| FUNC-REQ-C0002 | User is able to pay with Debit Card | FEA004 |
| FUNC-REQ-C0003 | User is able to change paying method | FEA004 |
| FUNC-REQ-C0004 | User is asked to accept payment minimum 2 times before acceptance | FEA004 |
| FUNC-REQ-C0005 | User is able to reset password securely | FEA003 |
| FUNC-REQ-C0006 | Business owner is able to manage products and inventory | FEA031 |
| FUNC-REQ-C0007 | Customer is able to submit service feedback | [FEA048](feature-customer-feedback.md) |
| FUNC-REQ-C0008 | Administrator is able to review collected feedback | [FEA048](feature-customer-feedback.md) |

## Non-Functional System Requirements (In General)

| ReqID | Category/Domain/Feature | Description |
|:-:|:-:|:-:|
| NON-FUNC-NR-0001 | Performance | The system must support scaling up to higher loads (up to 100 000 users) as defined in business requirements. |
| NON-FUNC-NR-0002 | Accessibility | The user interface must support accessibility principles and clear navigation. |
| NON-FUNC-NR-0003 | Security | The service must use secure authentication and encrypted communication. |
| NON-FUNC-NR-0004 | Availability | The service must support 24/7 operation with agreed SLA targets. |
| NON-FUNC-NR-0005 | Maintainability | The system must support container-based deployment and maintainable documentation. |

### Performance / Scalability Requirements

Performance requirements in a software service context define how well the software system accomplishes certain functions under specific conditions.

| ReqID | Domain/Feature | Description |
|:-:|:-:|:-:|
| PERF-REQ-0000 | **Response Time** | The service should respond to requests within a specified time frame under normal load conditions < 2 s |
| PERF-REQ-0001 |  **Throughput**   | The gateway service should be able to handle a certain number of requests per second without degradation of performance |
| PERF-REQ-0002 |  **Scalability**  | The service should be able to scale up to handle increased load, either by adding more resources (vertical scaling) or by distributing the load across multiple instances (horizontal scaling) |
| PERF-REQ-0003 | **Availability** | The service should achieve at least 99% availability according to the agreed SLA target |
| PERF-REQ-0004 | **Daily User Volume** | The service should support approximately 10 000 daily users in normal business use. |
| PERF-REQ-0005 | **Concurrent Usage** | The platform should support at least 100 simultaneous users under normal conditions and be designed for future scaling. |

### Security Requirements

| ReqID | Domain/Feature | Description |
|:-|:-:|:-:|
| SECURITY-REQ-0001 | Secure Communication | All communication between users, services, and integrations must be encrypted. |
| SECURITY-REQ-0002 | Authentication | Only authorized users may access restricted functions of the system. |
| SECURITY-REQ-0003 | Data Integrity | The system must protect order, payment, and user data from unauthorized modification. |
| SECURITY-REQ-0004 | Password Security | Passwords must be stored using strong hashing mechanisms. |
| SECURITY-REQ-0005 | Access Control | Administrative actions must be restricted to authorized roles only. |
| SECURITY-REQ-0006 | Vulnerability Management | The service must support regular vulnerability scanning and mitigation tracking. |
| SECURITY-REQ-0007 | Logging | Security-relevant events must be logged for monitoring and troubleshooting. |

### Accessibility Requirements

| ReqID | Domain/Feature  |  Description  |
|:-:|:-:|:-:|
| ACCESSIBILITY-REQ-0000 | **Keyboard Accessibility** | All functionality must be operable through a keyboard interface. |
| ACCESSIBILITY-REQ-0002 | **Text Alternatives** | Provide text alternatives for any non-text content. |
| ACCESSIBILITY-REQ-0003 |  **Time-based Media** | Provide alternatives for time-based media, such as captions for videos. |
| ACCESSIBILITY-REQ-0004 | **Contrast** | The user interface must provide sufficient contrast between text and background. |
| ACCESSIBILITY-REQ-0005 | **Form Labels** | All form fields must include clear labels and instructions. |
| ACCESSIBILITY-REQ-0006 | **Screen Reader Support** | Important content and controls must be understandable with assistive technologies. |

## Quality Assurance

Quality assurance is supported through automated testing, selected manual test cases, code reviews, and sprint-level validation.
Relevant acceptance criteria are verified before release.

## Standards and sources

1. **General Data Protection Regulation (GDPR)**: This regulation protects privacy and gives individuals control over their personal data.
2. **ePrivacy Directive**: This directive complements the GDPR and provides rules on confidentiality of communications and tracking technologies such as cookies.
3. **Directive on the legal protection of computer programs ('Software Directive')**: This directive protects computer programs by means of copyright.
4. **Directive on the enforcement of intellectual property right ('IPRED')**: This directive enforces intellectual property rights.
5. **Directive on the legal protection of databases ('Database Directive')**: This directive protects databases.
6. **EU Cybersecurity Act**: This act ensures safer hardware and software.
7. **Digital contract rules**: These rules make it easier for consumers and businesses to buy and sell digital content, digital services, goods, and 'smart goods' in the EU.
