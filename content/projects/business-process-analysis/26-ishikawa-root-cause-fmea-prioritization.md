---
title: Ishikawa Root-Cause Decomposition & FMEA Risk Prioritization
summary: Structuring warehouse sorting, receiving, and inventory registration bottlenecks at Cherepovetskie Paints across five 5M causal branches and ranking ten root causes by Risk Priority Number (RPN).
---

## 01. 5M Ishikawa (Fishbone) Causal Architecture

Following the problem-field diagnostic workshop at **Cherepovetskie Paints**, operational friction in **warehouse sorting, goods receiving, and inventory registration** was decomposed into **10 specific root causes** across **five 5M causal branches** (*People, Equipment, Raw Materials, Methods,* and *Measurements*).

![Ishikawa (Fishbone) Root-Cause Diagram & FMEA Risk Scoring — Cherepovetskie Paints](/ishikawa-root-cause-diagram.png)

### Downstream Business Impacts (Severity Anchors)
* **Customer Churn & Loss of Clients (`Max Severity S = 9`):** Driven by *People* and *Equipment* failures that cause mis-shipments, unfulfilled orders, and direct account attrition.
* **Product Returns & Extra Logistics Costs (`Max Severity S = 7`):** Driven by *Raw Materials*, *Methods*, and *Measurements* breakdowns that trigger reverse-logistics rework, write-offs, and administrative overhead.

---

## 02. FMEA Risk Priority Number (RPN) Ranking Matrix

To move from qualitative root-cause mapping to quantitative remediation sequencing, each root cause was scored using **Failure Mode and Effects Analysis (FMEA)** across three 1–10 scales: **Occurrence ($O$)**, **Detection Difficulty ($D$)**, and **Maximum Severity ($S$)**, yielding $\text{RPN} = O \times D \times S$:

| Rank | Root Cause | 5M Category | Occurrence ($O$) | Detection ($D$) | Max Severity ($S$) | RPN ($O \times D \times S$) | Share of Risk | Cumulative Share | Priority Tier |
| :---: | :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| **01** | **Outdated sorting equipment** | Equipment | 7 | 6 | 9 | **378** | 17.0% | 17.0% | **Critical** |
| **02** | **Errors in inventory accounting & goods registration system** | Measurements | 8 | 6 | 7 | **336** | 15.1% | 32.1% | **Critical** |
| **03** | **Lack of data accuracy validation during system entry** | Measurements | 7 | 6 | 7 | **294** | 13.3% | 45.4% | **Critical** |
| **04** | **Low qualification of warehouse personnel** | People | 7 | 4 | 9 | **252** | 11.4% | 56.8% | **Critical** |
| **05** | **Absence of standardized procedures for sorting & receiving** | Methods | 5 | 6 | 7 | **210** | 9.5% | 66.3% | **High** |
| **06** | **Lack of accountability for error detection** | People | 5 | 4 | 9 | **180** | 8.1% | 74.4% | **High** |
| **07** | **Malfunctioning barcode scanners** | Equipment | 6 | 3 | 9 | **162** | 7.3% | 81.7% | **Moderate** |
| **08** | **Insufficient quality control at the goods receiving stage** | Methods | 4 | 5 | 7 | **140** | 6.3% | 88.0% | **Moderate** |
| **09** | **Supply of materials from unreliable suppliers** | Raw Materials | 4 | 5 | 7 | **140** | 6.3% | 94.3% | **Moderate** |
| **10** | **Mismatch between product labeling & actual physical goods** | Raw Materials | 6 | 3 | 7 | **126** | 5.7% | 100.0% | **Moderate** |
| — | **Total / Portfolio Summary** | **All 5M** | **5.9** *(avg)* | **4.8** *(avg)* | **7.8** *(avg)* | **2,218** | **100.0%** | — | Mean: **221.8** · Median: **195.0** |

---

## 03. Risk Concentration by 5M Causal Category

| 5M Causal Branch | Root Causes | Total RPN | Mean RPN | Share of Total Risk | Primary Bottleneck Pattern |
| :--- | ---: | ---: | ---: | ---: | :--- |
| **Measurements** | 2 | **630** | 315.0 | 28.4% | High-frequency registration errors ($O=8$) compounded by zero automated input validation ($D=6$). |
| **Equipment** | 2 | **540** | 270.0 | 24.3% | Aging sorting hardware ($O=7, D=6$) and unreliable barcode scanners directly threatening client retention ($S=9$). |
| **People** | 2 | **432** | 216.0 | 19.5% | Skill gaps among warehouse staff ($O=7$) paired with diffuse ownership over catching errors before dispatch. |
| **Methods** | 2 | **350** | 175.0 | 15.8% | Missing Standard Operating Procedures (SOPs) for receiving/sorting and weak inbound QC checkpoints. |
| **Raw Materials** | 2 | **266** | 133.0 | 12.0% | Vendor reliability issues and SKU labeling discrepancies entering the warehouse upstream. |
| **Total Portfolio** | **10** | **2,218** | **221.8** | **100.0%** | **Top 2 categories (*Measurements* + *Equipment*) drive 52.8% of total risk** |

---

## 04. Pareto Remediation Roadmap (Wave 1 vs. Wave 2)

Applying the **Pareto principle** to the 2,218-point RPN baseline isolates four critical root causes (**RPN ≥ 250**) that represent **40% of identified causes** but generate **56.8% (1,260 RPN points)** of total operational risk:

1. **Wave 1 — Critical Infrastructure & Data Integrity (`RPN ≥ 250 · 56.8% of Risk`):**
   * **Upgrade Sorting Hardware (`RPN = 378`):** Replace legacy sorting equipment and repair/standardize handheld barcode scanners (`RPN = 162`) to eliminate physical mis-sorts at the source.
   * **Automate Inventory Registration & Input Validation (`RPN = 336` & `294`):** Enforce mandatory barcode scan verification and schema validation rules inside the WMS/ERP to prevent unverified manual entries.
   * **Warehouse Staff Certification (`RPN = 252`):** Launch targeted technical onboarding and practical SOP certification for warehouse operators.
2. **Wave 2 — Process Standardization & Vendor Governance (`RPN < 250 · 43.2% of Risk`):**
   * **Codify Receiving & Sorting SOPs (`RPN = 210` & `140`):** Establish mandatory inbound quality-control checklists and assign explicit single-point accountability (`RPN = 180`) for pre-shipment verification.
   * **Supplier Labeling SLAs (`RPN = 140` & `126`):** Enforce vendor barcode/labeling compliance standards and introduce penalty/re-qualification thresholds for unreliable suppliers.