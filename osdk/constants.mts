export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-6419-are-ubf" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-64-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ubfindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc6419AreUb" as const;
export const ONTOLOGY_DISPLAY_NAME = "UAE Banks Federation Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking industry self-regulatory rules, membership, and compliance history of the UAE Banks Federation (UBF) under ISIC 6419." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ubf-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "UbfRegulatoryRule": "ruleId",
  "UbfMemberBank": "memberBankId",
  "UbfComplianceEvent": "complianceEventId",
  "UbfGovernanceBody": "governanceBodyId",
  "UbfAuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "register-new-rule": {
    "objectType": "UbfRegulatoryRule",
    "primaryKey": "ruleId"
  },
  "enroll-member-bank": {
    "objectType": "UbfMemberBank",
    "primaryKey": "memberBankId"
  },
  "log-compliance-finding": {
    "objectType": "UbfComplianceEvent",
    "primaryKey": "complianceEventId"
  },
  "resolve-compliance-event": {
    "objectType": "UbfComplianceEvent",
    "primaryKey": "complianceEventId"
  },
  "append-audit-entry": {
    "objectType": "UbfAuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
