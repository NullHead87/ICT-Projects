# Requirement Specification V1.0


| | |
|:-:|:-:|
| Document | Requirement Specification |
| Specification name: | Requirement Specification ECSP1 eCommerce Platform |
| Author: | Kari Jänkälä |
| Version: | 1.0 |
| Date: | 23.3.2026 |

## Introduction

ECSP1 (eCommerce Server Platform V1.0) is a dynamic eCommerce platform built to provide PrestaShop [Prestashop](https://prestashop.com) as a service. designed to provide businesses with a seamless online selling experience. The platform offers customizable storefronts, secure transactions, and efficient order management. The project aims to develop a functional and user-friendly eCommerce platform system that supports businesses in scaling their online operations effectively. The development team, Your Team, is collaboratively working to ensure the robustness and security of the platform.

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
| BUSINESS-REQ-10     | Minimize the risk of data breaches and unauthorized access to sensitive information  | Protecting sensitive information is crucial for maintaining user trust and complying with data protection regulations. Minimizing the risk of data breaches helps prevent financial losses, legal issues, and damage to the company's reputation. |                 |
| BUSINESS-REQ-11 | Maintain a secure and reliable operating environment for all users| A secure and reliable operating environment ensures that users can access the system without interruptions or security concerns. This stability is essential for user satisfaction and retention.|
| BUSINESS-REQ-12     | Improve user trust and confidence in the system's security | Building user trust and confidence in the system's security measures encourages users to engage more with the platform and share sensitive information, knowing it is protected. |
| BUSINESS-REQ-31 | Ensure the reliability and availability of customer PrestaShop instances with minimal downtime |  High reliability and availability of PrestaShop instances are critical for business continuity and customer satisfaction. Minimizing downtime ensures that customers can consistently access their online stores, leading to better sales and user experience. |                             |
| BUSINESS-REQ-33 | Enable seamless integration of PrestaShop instances with other business applications and services | Seamless integration with other business applications and services enhances the functionality and efficiency of PrestaShop instances. It allows businesses to streamline operations, improve data flow, and provide a more comprehensive service to their customers. |                           |
| BUSINESS-REQ-61 | Ensure comprehensive testing of all user interfaces (frontend and backend) |  Comprehensive testing of user interfaces helps identify and fix issues before they affect users. This ensures a smooth and error-free experience, which is crucial for user satisfaction and system reliability. |                    |
| BUSINESS-REQ-63 | Integrate testing into the continuous integration/continuous delivery (CI/CD) pipeline  |  Integrating testing into the CI/CD pipeline allows for automated and continuous testing of the system. This helps catch issues early in the development process, reducing the time and cost of fixing bugs and ensuring a higher quality product. |      |
| BUSINESS-REQ-64 | Generate clear and concise test reports with detailed results and metrics |  Clear and concise test reports provide valuable insights into the system's performance and quality. Detailed results and metrics help stakeholders make informed decisions and prioritize improvements. |                    |


## Service Stakeholder Profiles 


| **ID**| Stakeholder/Profile | Description | Motivation/Rationale |
|:-:|:-:|:-:|:-:|
| PROF1 | Business Owner | A merchant or company representative who wants to use the platform to sell products online | Business growth and revenue |
| PROF2  |  End User / Customer |  A person who buys products from an online store built on the platform | Easy and secure shopping experience |
| PROF3 | Administrator | Person responsible for system administration, configuration, and operational support | Reliable service operation | 
| PROF4 | Product Owner | Person responsible for defining priorities and aligning business needs with development | Business value and feature prioritization |


## Service Stakeholder Map


Diagram provides a structured overview of all the stakeholders who are using or benefiting service 


```plantuml
@startuml
left to right direction
actor "Business Owner" as BO
actor "End User" as EU
actor "Administrator" as AD
actor "Product Owner" as PO
actor "Payment Provider" as PP
actor "Hosting Provider" as HP

rectangle "ECSP1 Service" {
}

BO --> "ECSP1 Service" : operates store
EU --> "ECSP1 Service" : buys products
AD --> "ECSP1 Service" : manages system
PO --> "ECSP1 Service" : defines priorities
PP --> "ECSP1 Service" : payment integration
HP --> "ECSP1 Service" : hosting services
@enduml
```

## End User / Customer story's as background information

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
| CUSTOMER-REQ-0004 |  As a End User, I expect secure checkout with selected payment Gateway |      |
| CUSTOMER-REQ-0005 | As an End User, I want the service to load quickly on both desktop and mobile devices. |
| CUSTOMER-REQ-0006 | As a Business Owner, I want to manage products and inventory easily. |
| CUSTOMER-REQ-0007 | As an End User, I want clear order confirmation and delivery tracking. |
| CUSTOMER-REQ-0008 | As a Business Owner, I want to collect customer feedback to improve the service. |


## Selected Customer's Journey Paths

**Customer journey path as PlantUML Statemachine -diagram**


The following diagram illustrates the typical journey of a [end user customer]() on ECSP1, from browsing products to tracking their order. Each step represents a key phase in the user experience, ensuring a smooth and seamless purchasing process.

```plantuml
[*] --> Browsing
Browsing : End User explores products
Browsing --> AddingToCart : Selects items
AddingToCart --> Checkout : Proceeds to payment
Checkout --> PaymentProcessing : Enters payment details
PaymentProcessing --> OrderConfirmation : Order successful
OrderConfirmation --> Tracking : End User follows delivery status
Tracking --> Feedback : Gives feedback about service
Feedback --> [*]
```

This structured document ensures clarity in requirements and stakeholder interactions for ECSP1.

## Selected Use Cases of _Our Service's_ 


**End User's Use Cases**

```plantuml
left to right direction
actor "End User" as EU
actor "Admin User" as AU

package eCommerce {
usecase "Login to platform" as UC1
usecase "Register" as UC3
usecase "Place_Order" as UC2
usecase "View_Order_Status" as UC4
usecase "Select_Payment_Status" as UC5
usecase "Process_Order" as UC11
usecase "Update_Order_Status" as UC12
usecase "Cancel_Order" as UC13
usecase "Generate_Sales_Report" as UC14
usecase "View_Analytics_Dashboard" as UC15
usecase "Export_Data" as UC16

EU -> UC1
EU -> UC2
EU -> UC3
EU -> UC4
EU -> UC5
AU -> UC11
AU -> UC12
AU -> UC13
AU -> UC14
AU -> UC15

}
```

It is useful to record all relevant use cases in one broader Use Case description because it allows you to view the system more easily. Attention! In the larger system as a whole, there may be several hundred different use cases.
A more detailed description of the use case in the training environment is provided using a use case-specific template file. For every use case, an independent file is created.

## Some Selected Use Case's as a table 

| Use Case | Domain |
|:-|:-:|
| [UC1 - Login to platform](./Use%20Cases/uc001.md)     | User Management  |
| [UC2 - Place Order](./Use%20Cases/uc002.md)  | Buying process |
| [UC3 - New User Register](./Use%20Cases/uc003.md)   | User Management |

## Preliminary MockUp-prototype layouts for solution/service

When defining the necessary features and functions for the service or solution under design, it is useful to sketch out some visible elements of the service layout.
In web design, these preliminary visual concepts of the user interface layout are called "Mockups." Mockups help validate the development team's understanding of the required design between the customer and the team. They also serve as a reference to check necessary functionalities during selected use cases.
Different layouts and visual representations of the service can reveal additional requirements that should be gathered in the requirements specification.

## Mockup Design Example for FEA048 - Customer Feedback Integration


The mockup for the customer feedback feature has been designed using Figma.

It represents the feedback modal that allows users to:
- Rate the service
- Submit written feedback
- Upload screenshots
- Provide contact information

### Mockup Preview

* Figma design link [Feedback](https://www.figma.com/make/XeAAuJUemIUeHw2QlUFbzx/eCommerce-UI-Mockup-with-Feedback?t=0RyZ7enZ1WyW1CLd-20&fullscreen=1)

* [Feedback mockup](mockup.png)


## System Requirements

> Commonly System requirements are higher-level requirements on the basis of which the system as a whole is defined.
> When designing services, from a technical point of view, different requirements arise
> technologies, equipment, or physical structures of realization. When defining a software service
> it is advisable to identify purely the technical / production requirements of the system in good time and record them in the requirements specification.
> Excessive concentration on the recording of technical production / implementation requirements may not be recommended because
> during design, software / service implementation requirements may still change. A solution that was considered handy during the development phase
> may prove costly during the commercialization phase of the service.
> Open in Google Translate

> In this section, it is worth considering, for example, the following

- How is the service produced? As a SAAS / PAAS / IAAS / HOSTED service etc
- Whether to use Cloud Services as part of the solution or to utilize our own servers
- Is it the so-called A hybrid service that utilizes multiple separate services
- How must the service be available 24 / 7h 100%? So is that even possible :)?
- What kind of SLA is prepared for the service?
- How much does the production of the service cost?
- What kind of data storage / archiving needs are related to the service?

> System level requirements look at the software / service as a whole and define it based on it
> e.g., technical requirements for the execution environment, resources required to maintain the service.
> System performance environment requirements include, for example, equipment requirements for the production environment or
> system runtime requirements, which may include requirements for performance, maintenance, certifications, etc

> What kind of execution environments are then used, for example, in commercial solutions? You can explore the examples at [Stack Share] (https://stackshare.io/):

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

> The implementation and use of different software / services is often governed by laws and regulations. The requirements required by these are usually recorded as restrictions
> and their impact often affects the implementation of the entire software / system. For this reason, they should be identified and clarified in a timely manner because of the impact
> may be quite decisive in the long run. As an example, the [EU GDPR Act] (https://en.wikipedia.org/wiki/General_Data_Protection_Regulation).


* [Product Feature MindMap](./product-mind-map.md)

| ConstReqId  | Description |
|:-:|:-:|
| CONSTRAINT-REQ-S001 | The service and personal data processing must comply with GDPR requirements. |
| CONSTRAINT-REQ-S002 | The platform must support EU accessibility requirements. |
| CONSTRAINT-REQ-S003 | The technical baseline must remain based on PrestaShop as required by the client. |
| CONSTRAINT-REQ-S004 | The service must be hosted within an environment that supports secure production operation. |

### Service primay features and functionalities

Here is link to outline some of basic features of solution/service as a form of mind-map. As a mindmap form it is useful to prepare a summary (A4 size) together with the client, which will contain the whole product in crystallization, if necessary.

* [Product Feature MindMap](./product-mind-map.md)

It is worth noting that some of the functional requirements are in practice essential functions, i.e. they can be "upgraded" to features.
As an example, the Online Banking service has the essential function "payment from account", which is an important feature of the service in practice. Over here
there are a number of other smaller and more specific functional requirements associated with functionality
If you are asked what the service / software can do, try to identify the most important functions!
They are quite certainly essential features. Think about what functions you can do, for example, on the online banking page? What are the most important functions you use most often? Is it worth considering at the definition stage whether all the features are necessary? You should try to group the key features first. The features can be specified by functional requirements, which are called expand the feature description. In practice, the features are larger entities that make up the entire service / software.
The Finnish word feature may be a bit misleading, because often when presenting products, the aim is to emphasize its "information security" as a feature of the product. This is not to say that this is one feature of the product software but a general "design philosophy." The product may contain features that allow it to be called secure.

**Priorization of essential features / functions**

- P1 = Mandatory
- P3 = Required
- P5 = Nice to have

| Feature | Priority | Description | 
|:-:|:-:|:-:|
| [FEA002](./Features/FEA002.md) | P1 | Secure payment process |
| [FEA003](./Features/FEA003.md) | P3 | User registration and authentication |
| [FEA010](./Features/FEA010.md) | P3 | Security notifications and monitoring |
| [FEA021](./Features/FEA021.md) | P3 | Deployment and rollback support |
| [FEA031](./Features/FEA031.md) | P1 | Easy online store setup |
| [FEA181](./Features/FEA181.md) | P5 | Extended analytics and reporting | 

## Functional Requirements (In General level)


What are the functional requirements? Functional requirements describe the operation required of a software / system. Functional requirements are the most easily identifiable. Avoid writing multiple claims in the same sentence! Each requirement separately.
> You can present them in a table or refer to [one] (bases / baseline requirements list.md) for a larger entity

| ReqID  | Description | Feature/Domain |
|:-:|:-|:-:|
| FUNC-REQ-C0001 | User is able to pay with VISA | [FEA004](./Features/FEA004.md) | 
| FUNC-REQ-C0002 | User is able to pay with Debit Card | [FEA004](./Features/FEA004.md) | 
| FUNC-REQ-C0003 | User is able to change paying method | [FEA004](./Features/FEA004.md) | 
| FUNC-REQ-C0004 | User is asked to accept payment minimum 2 times before acceptance | [FEA004](./Features/FEA004.md) | 
| FUNC-REQ-C0005 | User is able to reset password securely | [FEA003](./Features/FEA003.md) |
| FUNC-REQ-C0006 | Business owner is able to manage products and inventory | [FEA031](./FEA031.md) |
| FUNC-REQ-C0007 | Customer is able to submit service feedback | [FEA048](./Features/FEA048.md) |
| FUNC-REQ-C0008 | Administrator is able to review collected feedback | [FEA048](./Features/FEA048.md) |

## Non-Functional System Requirements (In General)

> What are the non-functional requirements? You can present the different requirements in a separate table or refer here to [one] (bases / baseline requirements list.md) larger table.
> [Non-Functional Requirements] (https://en.wikipedia.org/wiki/Non-functional_requirement) includes a wide range of different perspectives on a software purchase product. The main author
> from a perspective are: Performance, accessablitiy, security, and maintainability
> You can present the different requirements in a separate table or refer here to [one] (bases / baseline requirements list.md) larger table.
> How well does the service / component or other part of the service perform during the load? What are the bottlenecks. What requirements should the service be able to meet?

| ReqID | Categorey/Domain/Feature | Description |
|:-:|:-:|:-:|
| NON-FUNC-NR-0001 | Performance | The system must support scaling up to higher loads (up to 100 000 users) as defined in business requirements. |
| NON-FUNC-NR-0002 | Accessibility | The user interface must support accessibility principles and clear navigation. |
| NON-FUNC-NR-0003 | Security | The service must use secure authentication and encrypted communication. |
| NON-FUNC-NR-0004 | Availability | The service must support 24/7 operation with agreed SLA targets. |
| NON-FUNC-NR-0005 | Maintainability | The system must support container-based deployment and maintainable documentation. |

### Performance / Scalability Requirements


Performance requirements in a software service context define how well the software system accomplishes certain functions under specific conditions1

| ReqID | Domain/Feature | Description |
|:-:|:-:|:-:|
| PERF-REQ-0000 | **Response Time** | The service should respond to requests within a specified time frame under normal load conditions < 2 s |
| PERF-REQ-0001 |  **Throughput**   | The gateway service should be able to handle a certain number of requests per second without degradation of performance |
| PERF-REQ-0002 |  **Scalability**  | The service should be able to scale up to handle increased load, either by adding more resources (vertical scaling) or by distributing the load across multiple instances (horizontal scaling) |
| PERF-REQ-0003 | **Availability** | The service should achieve at least 99% availability according to the agreed SLA target |                         
| PERF-REQ-0004 | **Daily User Volume** | The service should support approximately 10 000 daily users in normal business use. |
| PERF-REQ-0005 | **Concurrent Usage** | The platform should support at least 100 simultaneous users under normal conditions and be designed for future scaling. |

### Security Requirements

> Security requirements in a software product refer to the standards and specifications that the product must meet to ensure its security. These requirements are often guided by laws and regulations.



Add some missing requirements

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

> Accessibility requirements refer to the standards and specifications that a product, service, or environment must meet to be usable by as many people as possible, including those with disabilities. These requirements are often guided by laws and regulations.



| ReqID | Domain/Feature  |  Description  |
|:-:|:-:|:-:|
| ACCESSABILTY-REQ-0000 | **Keyboard Accessibility** | All functionality must be operable through a keyboard interface. |
| ACCESSABILTY-REQ-0002 | **Text Alternatives** | Provide text alternatives for any non-text content. |
| ACCESSABILTY-REQ-0003 |  **Time-based Media** | Provide alternatives for time-based media, such as captions for videos. |
| ACCESSABILTY-REQ-0004 | **Contrast** | The user interface must provide sufficient contrast between text and background. |
| ACCESSABILTY-REQ-0005 | **Form Labels** | All form fields must include clear labels and instructions. |
| ACCESSABILTY-REQ-0006 | **Screen Reader Support** | Important content and controls must be understandable with assistive technologies. |

## Quality Assurance

Quality assurance is supported through automated testing, selected manual test cases, code reviews, and sprint-level validation. 
Testing activities are documented in the Master Test Plan, and relevant acceptance criteria are verified before release.

- Link to [Master Test Plan](../50-Test-management/master-test-plan.md)

## Software architecture, placement view, database description, and integrations

Software implementation requirements can be set for pre-defined technologies that must be followed in development. All needed information about service architecture is located at:

* [Software architecture](../30-Architecture-and-design/architecture-and-design.md)

## Preliminary Release Plan for the service

* [Release Plan](../40-Release-management/release-plan.md)
* [Template of Release Note](../40-Release-management/release-note-v0.md)

## Standards and sources

> As part of the requirements definition, it is essential to identify important sources that are useful or relevant to the whole. Standards and pre-distributed guidelines are useful sources and as needed
> clarify the meaning of the requirements.

1. **General Data Protection Regulation (GDPR)**: This regulation protects privacy and gives individuals control over their personal data.
2. **ePrivacy Directive**: This directive complements the GDPR and provides rules on confidentiality of communications and tracking technologies such as cookies.
3. **Directive on the legal protection of computer programs ('Software Directive')**: This directive protects computer programs by means of copyright.
4. **Directive on the enforcement of intellectual property right ('IPRED')**: This directive enforces intellectual property rights.
5. **Directive on the legal protection of databases ('Database Directive')**: This directive protects databases.
6. **EU Cybersecurity Act**: This act ensures safer hardware and software.
7. **Digital contract rules**: These rules make it easier for consumers and businesses to buy and sell digital content, digital services, goods, and 'smart goods' in the EU.

Please note that these are just a few examples and the specific laws and rules may vary depending on the context and the specific needs of your software service. It's always a good idea to consult with a legal expert to ensure compliance with all relevant laws and regulations.
