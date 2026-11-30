/**
 * The 43 SOC 2 Type II criteria, in the order an auditor reads them, plus the
 * seven the sample pack leaves open.
 *
 * Single source for the hero pack grid, the hero gap rows and the coverage
 * grid on the home page. Before this they were three separate hardcoded sets
 * that did not agree with each other.
 */

export type Criterion = { id: string; title: string };

export const SOC2_CRITERIA: Criterion[] = [
  { id: "CC1.1", title: "Integrity and Ethical Values" },
  { id: "CC1.2", title: "Board Oversight and Independence" },
  { id: "CC1.3", title: "Organizational Structure and Reporting Lines" },
  { id: "CC1.4", title: "Commitment to Competence" },
  { id: "CC1.5", title: "Individual Accountability" },
  { id: "CC2.1", title: "Quality of Information" },
  { id: "CC2.2", title: "Internal Communication" },
  { id: "CC2.3", title: "External Communication" },
  { id: "CC3.1", title: "Objectives Specification" },
  { id: "CC3.2", title: "Risk Identification and Analysis" },
  { id: "CC3.3", title: "Fraud Consideration" },
  { id: "CC3.4", title: "Change Risk Assessment" },
  { id: "CC4.1", title: "Ongoing and Separate Evaluations" },
  { id: "CC4.2", title: "Evaluation and Communication of Deficiencies" },
  { id: "CC5.1", title: "Selection of Control Activities" },
  { id: "CC5.2", title: "General Controls over Technology" },
  { id: "CC5.3", title: "Deployment Through Policies and Procedures" },
  { id: "CC6.1", title: "Logical Access Security" },
  { id: "CC6.2", title: "User Registration and Credential Management" },
  { id: "CC6.3", title: "Access Authorization and Modification" },
  { id: "CC6.4", title: "Physical Access Restrictions" },
  { id: "CC6.5", title: "Disposal of Physical Assets" },
  { id: "CC6.6", title: "Protection Against External Threats" },
  { id: "CC6.7", title: "Restriction of Information Transmission" },
  { id: "CC6.8", title: "Unauthorized and Malicious Software Controls" },
  { id: "CC7.1", title: "Configuration and Vulnerability Detection" },
  { id: "CC7.2", title: "Anomaly Monitoring" },
  { id: "CC7.3", title: "Security Event Evaluation" },
  { id: "CC7.4", title: "Incident Response" },
  { id: "CC7.5", title: "Recovery from Security Incidents" },
  { id: "CC8.1", title: "Change Management" },
  { id: "CC9.1", title: "Business Disruption Risk Mitigation" },
  { id: "CC9.2", title: "Vendor and Business Partner Risk" },
  { id: "A1.1", title: "Processing Capacity Management" },
  { id: "A1.2", title: "Environmental Protections, Backup and Recovery" },
  { id: "A1.3", title: "Recovery Plan Testing" },
  { id: "C1.1", title: "Identification and Maintenance of Confidential Information" },
  { id: "C1.2", title: "Disposal of Confidential Information" },
  { id: "PI1.1", title: "Processing Information Quality" },
  { id: "PI1.2", title: "Input Completeness and Accuracy" },
  { id: "PI1.3", title: "System Processing Controls" },
  { id: "PI1.4", title: "Output Delivery" },
  { id: "PI1.5", title: "Storage of Inputs and Outputs" },
];

/** The seven criteria the sample pack leaves open. */
export const OPEN_CRITERIA = new Set([
  "CC5.3",
  "CC6.6",
  "CC9.2",
  "A1.2",
  "A1.3",
  "C1.2",
  "PI1.5",
]);
