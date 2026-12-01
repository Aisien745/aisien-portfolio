---
title: AS-IS to TO-BE Process Reengineering & CRM Implementation Plan
summary: Comparing legacy manual customer feedback workflows against an automated CRM-driven TO-BE architecture at Cherepovetskie Paints, backed by a four-workstream rollout roadmap.
---

## 01. Process Transformation Overview (AS-IS vs. TO-BE)

To resolve the multi-day SLA breaches, dropped inquiries, and manual Excel tracking identified in earlier audits at **Cherepovetskie Paints**, the **Customer Feedback Handling** workflow was reengineered from a fragmented three-lane manual process (**AS-IS**) into a streamlined, CRM-automated two-lane architecture (**TO-BE**):

| Operational Dimension | Legacy AS-IS Process | Reengineered TO-BE Process |
| :--- | :--- | :--- |
| **Customer Intake Channel** | Unstructured intake via email, phone, and messengers[cite: 33] | Structured self-service **Website Form** with topic and channel selection[cite: 34] |
| **Swimlane Architecture** | 3 lanes (*Customer*, *Customer Service Specialist*, *Responsible Department*) with manual handoffs[cite: 33] | 2 lanes (*Customer*, *Responsible Department*) via automated CRM task routing[cite: 34] |
| **Ticket Assignment & SLA Control** | Manual queue pickup; no automated escalation reminders[cite: 33] | Automated specialist assignment + **every-business-day CRM timer alerts**[cite: 34] |
| **Customer Status Updates** | Manual replies across disconnected channels[cite: 33] | Automated CRM response delivery via the customer's preferred channel[cite: 34] |
| **Closure & FAQ Knowledge Base** | Manual ticket closure and manual entry into standalone **Excel** sheets[cite: 33] | Automatic **"Completed"** status transition and native **CRM FAQ** logging[cite: 34] |

---

## 02. Legacy Workflow: Customer Feedback Handling (AS-IS)

![Paint Manufacturing Cherepovetskie Paints — Customer Feedback Handling AS IS](/AS-IS.png)

* **Key Bottlenecks:** Incoming inquiries arrive across fragmented channels (email, phone, messengers) without automated routing[cite: 33]. When cross-departmental input is needed, tickets pass manually between the Customer Service Specialist and the Responsible Department, while resolved cases require manual logging into an external Excel FAQ tracker[cite: 33].

---

## 03. Target Workflow: Automated CRM Architecture (TO-BE)

![Paint Manufacturing Cherepovetskie Paints — Customer Feedback Handling TO BE](/TO-BE.png)

* **Key Architectural Upgrades:** Customers submit structured tickets via a **Website Form** directly into the **CRM**, triggering instant specialist assignment[cite: 34]. Built-in daily business-day timer events enforce SLA compliance during resolution, responses dispatch automatically via the customer's chosen channel, and ticket statuses close automatically upon resolution[cite: 34].

---

## 04. Four-Workstream Implementation Roadmap

To transition operations from the **AS-IS** baseline to the **TO-BE** target state, execution is structured into four coordinated workstreams spanning **September – November 2024**:

### Workstream 1: CRM System Deployment & Rollout

| Action Item | Objective | Expected Deliverable | Accountable Owner | Deadline |
| :--- | :--- | :--- | :--- | :--- |
| **Analysis & CRM Selection** | Select the optimal automation platform for inquiry management | Target CRM platform evaluated and approved | IT Department, Project Manager | Sep 10, 2024 |
| **Legacy System Integration** | Connect CRM with existing internal enterprise databases | CRM integrated with internal systems | IT Department | Oct 1, 2024 |
| **Automated Statuses & Alerts** | Automate ticket lifecycle transitions and SLA notifications | Automated status workflows and alerts live in CRM | IT Department, CRM Administrator | Oct 15, 2024 |
| **CRM QA Testing** | Validate system stability and workflows prior to launch | CRM tested and signed off for production | IT Department, QA Testers | Oct 20, 2024 |
| **Pilot CRM Launch** | Deploy CRM to a controlled cohort of frontline users | Pilot group actively managing tickets in CRM | Project Manager, Team Managers | Nov 1, 2024 |
| **Company-Wide Rollout** | Scale CRM adoption across all departments | 100% of operational teams working in CRM | Project Manager, All Departments | Nov 15, 2024 |

### Workstream 2: Website Intake Form Engineering

| Action Item | Objective | Expected Deliverable | Accountable Owner | Deadline |
| :--- | :--- | :--- | :--- | :--- |
| **Form UX/UI Design** | Design an intuitive customer inquiry submission interface | Approved website form wireframes and UI spec | Web Developer, UX/UI Designer | Sep 5, 2024 |
| **Form Development & Coding** | Build and deploy the structured intake form on the website | Live customer feedback form published on site | Web Developer | Sep 20, 2024 |
| **Form QA Testing** | Verify input validation, routing fields, and stability | Form tested and operating without errors | QA Testers | Sep 25, 2024 |
| **Web Form–to–CRM Integration** | Automate real-time inquiry ingestion from website to CRM | Website form connected directly to CRM pipeline | Web Developer, IT Department | Oct 1, 2024 |

### Workstream 3: Staff CRM Training & Certification

| Action Item | Objective | Expected Deliverable | Accountable Owner | Deadline |
| :--- | :--- | :--- | :--- | :--- |
| **Training Curriculum Design** | Develop structured onboarding guides and CRM playbooks | Standardized CRM training program finalized | HR Department, CRM Administrator | Sep 15, 2024 |
| **Key User Training Delivery** | Train core specialists and department leads on TO-BE flows | Core frontline specialists certified on CRM | HR Department, Team Leads | Oct 1, 2024 |
| **Company-Wide Staff Training** | Scale CRM onboarding across all remaining staff | All employees trained on standardized workflows | HR Department | Oct 10, 2024 |
| **Competency Assessments** | Verify practical CRM proficiency and SLA rule retention | Employees pass post-training certification tests | HR Department, Team Leads | Oct 15, 2024 |

### Workstream 4: Automated Reporting & FAQ Knowledge Base

| Action Item | Objective | Expected Deliverable | Accountable Owner | Deadline |
| :--- | :--- | :--- | :--- | :--- |
| **CRM Reporting Configuration** | Automate SLA turnaround tracking and KPI dashboards | CRM generates automated SLA and volume reports | CRM Administrator | Oct 5, 2024 |
| **Automated FAQ Sync** | Eliminate manual copy-paste updates into standalone spreadsheets | Resolved inquiry records auto-indexed into CRM FAQ | IT Department | Oct 10, 2024 |
| **Reporting & FAQ QA Testing** | Validate end-to-end reporting accuracy and FAQ indexing | Automated reporting and FAQ workflows verified | QA Testers | Oct 20, 2024 |