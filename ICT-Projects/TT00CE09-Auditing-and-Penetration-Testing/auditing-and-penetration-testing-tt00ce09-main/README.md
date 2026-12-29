# TT00CE09 - Auditing and Penetration Testing  
  
**JAMK UNiversity of Applied Sciences**  
  
## Team01 - Security Audit Project  
- Jänkälä Kari AG3021
- Korhonen Petra AD4570
- Shevchenko Yan AE6030
- Mukhtar Abdullahi Yonis AG3377
- Alshaheen Hamza AG3020
  
This repository contains the documentation, assessment results, and supporting evidence for Team 01's security auditing group assignment.  
  
The project focuses on conducting a technical security audit of the shared Virtual Learning Environment (VLE) using the provided Custom Auditing Checklist.  
  
**Project status:** Completed  
  
---  
  
## 1. Audit Objective  
   
The objective is to assess the shared VLE environment against the provided **Custom Auditing Checklist**. The group will evaluate technical security controls, identify potential vulnerabilities and misconfigurations, and consider their effects on confidentiality, integrity, and availability. Conclusions will be supported by relevant technical evidence.  
  
## 2. Audit Scope  
  
The audit target is the shared VLE laboratory environment.  The initial scope covers the relevant systems, network segments, and services. The exact scope may be adjusted as the group learns more about the environment.  
  
### 2.1 Included Systems  
  
Based on the available VLE overview, the following systems are initially included in the audit:  
  
| Network | System | IP Address |
|---|---|---|
| WS-net (10.1.0.0/24) | WS01 | 10.1.0.10 |
| WS-net (10.1.0.0/24) | Xubuntu | 10.1.0.100 |
| Servers-net (10.3.0.0/24) | DC01 / Active Directory | 10.3.0.10 |
| Servers-net (10.3.0.0/24) | WSUS | 10.3.0.11 |
| Servers-net (10.3.0.0/24) | SRV01 | 10.3.0.12 |
| DMZ (10.4.0.0/24) | NS1 / DNS Server | 10.4.0.10 |
| DMZ (10.4.0.0/24) | WWW / Web Server | 10.4.0.11 |
| Network Infrastructure | OPNsense Firewall | Multiple interfaces |
  
**Domains:**  
- DMZ: `group1.kyberaudit.vle.fi`
- Active Directory: `ad.ttc60z.vle.fi`

### 2.2 Excluded Systems  
  
The Admin-net (`10.2.0.0/24`) is excluded from the initial audit scope because it is primarily intended for individual penetration-testing activities, as stated in the assignment instructions.  
  
Excluded systems include:  
  
- Kali-WS
- OWASP Juice Shop / OvarjoChallenge
- Metasploitable2
  
Admin-net may be used as a source for authorized auditing activities, but its systems will not be assessed as audit targets.  
  
Other exclusions, if necessary, will be documented and justified during the audit.  
  

## 3. Team Responsibilities

The group has divided the audit responsibilities based on the systems and security areas included in the audit scope.  
  
Each team member is responsible for assessing their assigned systems, collecting relevant evidence, documenting findings, and contributing to the final audit report.  
  

### 3.1 Initial Responsibility Areas

Based on the instructor's feedback, the group will coordinate the assessment of Windows and Linux systems to ensure consistent security evaluations.

| Member | Primary Responsibility | Collaboration |
|---|---|---|
| Yonis Mukhtar Abdullahi | DMZ: WWW and NS1 | Linux security assessment with Hamza |
| Yan Shevchenko | DC01 and Active Directory | WS01 assessment with Kari |
| Kari Jänkälä | WSUS and SRV01 | WS01 assessment with Yan |
| Hamza Alshaheen | Xubuntu | Linux security assessment with Yonis |
| Petra Korhonen | Project management, quality assurance, report compilation, and OPNsense firewall | Network security and coordination across the group |

### 3.2 Cross-System Collaboration

**Windows Environment – Yan and Kari**

Yan and Kari will coordinate the assessment of Windows servers and the WS01 workstation. The assessment will consider Active Directory configurations, Group Policy settings, access controls, patch management, and system hardening.

**Linux Environment – Yonis and Hamza**

Yonis and Hamza will collaborate on Linux system security, including the Xubuntu workstation and relevant DMZ servers. The assessment will focus on user permissions, SSH configurations, running services, and system hardening.

**Network Security – Petra**

Petra will assess OPNsense firewall configurations and network segmentation, coordinating with other members when cross-network testing is required.

The responsibility areas may be adjusted as the audit progresses.

  
### 3.3 Decided Folder Structure  
  
```text
Auditing and Penetration Testing TT00CE09/
├── 01_DMZ/
│   ├── NS1/
│   └── WWW/
├── 02_SERVERS/
│   ├── DC01/
│   │   ├── notes/
│   │   ├── scans/
│   │   ├── screenshots/
│   │   └── report.md
│   ├── SRV01/
│   └── WSUS/
├── 03_WS/
│   ├── WS01/
│   └── XUBUNTU/
├── 04_FW/
│   └── OPNsense/
└── README.md
```

Each audited system will have its own directory for storing scan results, screenshots, notes, and system-specific findings. The DC01 directory currently serves as the initial template for this structure.

All team members have access to the shared repository and are responsible for documenting their assigned systems.

The group will use a consistent file naming convention:

`[Target]_[IP]_[Tool]_[Date].[extension]`

Example: `DC01_10.3.0.10_nmap_2026-10-17.xml`

Significant findings and compliance assessments will be reviewed together to ensure consistency and quality across the final audit report.

The repository structure and responsibilities may be updated as the project progresses.  
  

## 4. Planned Assessment Activities

The group will conduct a technical security audit of the shared VLE environment using the provided Custom Auditing Checklist.  
  
The planned assessment activities include:  

- Review the network architecture and identify relevant systems and services.
- Examine security configurations and controls against the audit criteria.
- Review network segmentation, firewall rules, and access controls.
- Review operating system configurations, user permissions, and system hardening.
- Assess web server and DNS security configurations.
- Review patch management and system update configurations.
- Perform vulnerability scanning and manual verification where appropriate.
- Collect evidence and document assessment results.

### 4.1 Planned Technical Assessment Methods

The following methods and tools may be used where applicable:

- **Host Discovery:** Identify active systems within the audit scope.
- **TCP Port Scanning:** Identify open ports and accessible services.
- **UDP Port Scanning:** Examine relevant UDP services when necessary.
- **Service and Version Detection:** Identify running services and software versions.
- **Vulnerability Scanning:** Identify potential security weaknesses and misconfigurations.
- **SSH Auditing:** Review SSH configurations on relevant Linux systems using tools such as `ssh-audit`.
- **Firewall Rule Review:** Examine OPNsense firewall rules and network segmentation.
- **Configuration Review:** Examine relevant operating system, application, and security settings.
- **Manual Validation:** Verify significant scanner observations using appropriate technical methods.

### 4.2 Assessment and Documentation

Each team member will document the assessment activities performed on their assigned systems.

The results will be evaluated against the Custom Auditing Checklist using the following classifications:

- **Yes (Compliant):** The assessed control meets the audit criterion.
- **No (Non-Compliant):** The assessed control does not meet the audit criterion.
- **N/A (Not Applicable):** The criterion does not apply to the assessed environment, with justification.

Scanner results will be treated as supporting evidence rather than automatically confirmed findings.

Significant findings will be reviewed, documented, and supported by relevant technical evidence. Recommendations will be provided where appropriate.


## 5. Expected Evidence Sources

The group will collect technical evidence to support the assessment results and conclusions based on the Custom Auditing Checklist.

Evidence is expected to include:

- **Nmap Scan Results:** Host discovery, open ports, running services, and version information.
- **Vulnerability Scanner Reports:** Potential vulnerabilities and security misconfigurations.
- **DNS Enumeration Results:** DNS records and service configuration information.
- **System Configuration Information:** Operating system settings, user permissions, security policies, and installed updates.
- **Firewall Configurations:** OPNsense firewall rules, network segmentation, and access restrictions.
- **Web Server Responses:** HTTP security headers, TLS configurations, and relevant web application security settings.
- **System Logs:** Authentication events, system activities, and security-related events.
- **Screenshots:** Visual evidence of configurations, observations, and significant findings.
- **Manual Validation Results:** Command outputs and other technical evidence used to verify scanner observations.

### 5.1 Evidence Storage and Documentation

All collected evidence will be organized in the shared GitLab repository under the corresponding system directories.

Evidence will be stored in appropriate formats:

- **Scan results:** `.xml`, `.txt`
- **Screenshots:** `.png`
- **Configuration exports:** `.txt`, `.xml`, or other relevant formats
- **Analyst notes and findings:** `.md`
- **Larger reports:** `.pdf`

Each evidence file will follow the agreed naming convention:

`[Target]_[IP]_[Tool]_[Date].[extension]`

For example:

`WSUS_10.3.0.11_nmap_2026-10-17.xml`

Collected evidence will be referenced in the relevant system reports and linked to the applicable audit criteria.


### 5.2 Evidence Validation

Significant observations will be reviewed and, where appropriate, verified through configuration reviews, log analysis, protocol testing, or manual verification.

The group will prioritize evidence quality, relevance, and traceability over the total amount of collected data.

Sensitive information, including passwords, credentials, and private keys, will not be committed to the repository.

  

## 6. Assumptions, Limitations and Dependencies

The initial audit plan is based on the assignment instructions, the provided Custom Auditing Checklist, and the available VLE network topology.

At the time of planning, no technical assessments have been performed. System configurations, available services, and security controls will be verified during the audit.

### 6.1 Assumptions

- The VLE environment and network topology correspond to the provided documentation.
- The systems included in the initial scope will be accessible during the assessment.
- The provided Custom Auditing Checklist will serve as the primary audit criteria.
  

### 6.2 Limitations

- The assessment is limited to the systems and network segments defined in the audit scope.
- Admin-net (10.2.0.0/24) is excluded from the assessment.
- The audit focuses on technical security controls rather than organizational policies, personnel interviews, or administrative processes.
- Available time, tools, and access permissions may limit the depth of technical testing.
- Not every scanner observation will necessarily be manually validated.  Priority will be given to significant findings relevant to the audit criteria.

### 6.3 Dependencies

- Access to the shared VLE environment and the required systems.
- Availability of appropriate auditing and scanning tools.
- Cooperation and communication between team members.
- A shared GitLab repository for documentation and evidence management.
- Sufficient time to conduct assessments, validate findings, and prepare the final report.

The audit plan is a working document and may be updated as more information becomes available during the assessment.
  

## 7. Audit Criteria

The provided Custom Auditing Checklist will be used as the primary criteria for evaluating the security of the shared VLE environment.

The checklist covers seven security areas:

1. **Identity and Access Management (IAM)**
   - User account management
   - Password policies
   - Multi-Factor Authentication (MFA)

2. **Network Security and Firewall Auditing**
   - Network architecture and segmentation
   - Firewall configuration and rules
   - Real-time network monitoring
   - Network services and protocols

3. **Policies and Systems Auditing**
   - Approved applications and scheduled tasks
   - System configuration baselines

4. **Data Security and Privacy**
   - Data Loss Prevention (DLP)
   - Encryption
   - Monitoring and alerts

5. **Web Application Security**
   - OWASP Top 10
   - Web Application Firewall (WAF)
   - Web server access controls
   - Input validation

6. **Incident Response and Breach Management**
   - SIEM integration
   - Alert configuration

7. **Endpoint and System Hardening**
   - Windows server security
   - Unix/Linux host security
   - Web server hardening
   - Database security
  

### 7.1 Findings and Recommendations

Each assessment result will be supported by relevant technical evidence collected during the audit.

Significant findings will be documented with:

- The relevant audit criterion
- The affected system or service
- Description of the observation
- Supporting technical evidence
- Security risks and potential impact
- Recommended corrective actions

The group will review the assessment results together to ensure consistent evaluation and reporting.

The final audit report will summarize the audit scope, assessment methods, significant findings, risk considerations, and recommendations.



