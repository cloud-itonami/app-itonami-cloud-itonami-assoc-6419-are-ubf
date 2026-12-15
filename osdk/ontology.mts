import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-6419-are-ubf under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objUbfRegulatoryRule = defineObject({
  apiName: "UbfRegulatoryRule",
  displayName: "UBF Regulatory Rule",
  pluralDisplayName: "UBF Regulatory Rules",
  description: "A self-regulatory rule or circular issued by the UAE Banks Federation governing member bank conduct.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    effectiveDate: ts(),
    isMandatory: bool(),
    revisionCount: int(),
    memberBankId: str(),
    governanceBodyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUbfMemberBank = defineObject({
  apiName: "UbfMemberBank",
  displayName: "UBF Member Bank",
  pluralDisplayName: "UBF Member Banks",
  description: "A licensed bank that is a member of the UAE Banks Federation.",
  primaryKeyPropertyApiName: "memberBankId",
  titlePropertyApiName: "memberBankId",
  implementsInterfaces: interfaceMapping,
  properties: {
    memberBankId: str(),
    bankNameArabic: str(),
    bankNameEnglish: str(),
    membershipDate: ts(),
    isActive: bool(),
    tierLevel: int(),
    complianceEventId: str(),
    governanceBodyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUbfComplianceEvent = defineObject({
  apiName: "UbfComplianceEvent",
  displayName: "UBF Compliance Event",
  pluralDisplayName: "UBF Compliance Events",
  description: "An audit or compliance finding against a member bank regarding a specific regulatory rule.",
  primaryKeyPropertyApiName: "complianceEventId",
  titlePropertyApiName: "complianceEventId",
  implementsInterfaces: interfaceMapping,
  properties: {
    complianceEventId: str(),
    findingSeverity: str(),
    eventDate: ts(),
    resolutionStatus: str(),
    penaltyAmount: dbl(),
    isResolved: bool(),
    ledgerEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUbfGovernanceBody = defineObject({
  apiName: "UbfGovernanceBody",
  displayName: "UBF Governance Body",
  pluralDisplayName: "UBF Governance Bodys",
  description: "A committee or board within the UAE Banks Federation responsible for rule-making and oversight.",
  primaryKeyPropertyApiName: "governanceBodyId",
  titlePropertyApiName: "governanceBodyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governanceBodyId: str(),
    bodyName: str(),
    jurisdictionScope: str(),
    formedDate: ts(),
    memberCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUbfAuditLedgerEntry = defineObject({
  apiName: "UbfAuditLedgerEntry",
  displayName: "UBF Audit Ledger Entry",
  pluralDisplayName: "UBF Audit Ledger Entrys",
  description: "An immutable audit trail entry recording changes to rules, memberships, or compliance events.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    actionType: str(),
    actorId: str(),
    timestamp: ts(),
    hashDigest: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberBankIssuedRules = defineLink({
  apiName: "memberBankIssuedRules",
  one: {
    object: objUbfMemberBank,
    metadata: {
      apiName: "issuedRules",
      displayName: "issuedRules",
      pluralDisplayName: "issuedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUbfRegulatoryRule,
    metadata: {
      apiName: "issuingBanks",
      displayName: "issuingBanks",
      pluralDisplayName: "issuingBanks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "memberBankId",
});

export const linkComplianceEventForBank = defineLink({
  apiName: "complianceEventForBank",
  one: {
    object: objUbfComplianceEvent,
    metadata: {
      apiName: "relatedBanks",
      displayName: "relatedBanks",
      pluralDisplayName: "relatedBanks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUbfMemberBank,
    metadata: {
      apiName: "complianceEvents",
      displayName: "complianceEvents",
      pluralDisplayName: "complianceEvents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "complianceEventId",
});

export const linkGovernanceBodyOverseesRules = defineLink({
  apiName: "governanceBodyOverseesRules",
  one: {
    object: objUbfGovernanceBody,
    metadata: {
      apiName: "overseenRules",
      displayName: "overseenRules",
      pluralDisplayName: "overseenRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUbfRegulatoryRule,
    metadata: {
      apiName: "overseeingBodies",
      displayName: "overseeingBodies",
      pluralDisplayName: "overseeingBodies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governanceBodyId",
});

export const linkAuditLedgerRecordsEvent = defineLink({
  apiName: "auditLedgerRecordsEvent",
  one: {
    object: objUbfAuditLedgerEntry,
    metadata: {
      apiName: "recordedEvents",
      displayName: "recordedEvents",
      pluralDisplayName: "recordedEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUbfComplianceEvent,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ledgerEntryId",
});

export const linkGovernanceBodyMembersBank = defineLink({
  apiName: "governanceBodyMembersBank",
  one: {
    object: objUbfGovernanceBody,
    metadata: {
      apiName: "representedBanks",
      displayName: "representedBanks",
      pluralDisplayName: "representedBanks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUbfMemberBank,
    metadata: {
      apiName: "governanceBodies",
      displayName: "governanceBodies",
      pluralDisplayName: "governanceBodies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governanceBodyId",
});

export const actionRegisterNewRule = defineCreateObjectAction({
  objectType: objUbfRegulatoryRule,
  apiName: "register-new-rule",
  displayName: "Register New Rule",
  description: "Create a new regulatory rule entry in the UBF catalog with mandatory metadata.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnrollMemberBank = defineCreateObjectAction({
  objectType: objUbfMemberBank,
  apiName: "enroll-member-bank",
  displayName: "Enroll Member Bank",
  description: "Add a new member bank to the federation with tier assignment and membership date.",
  status: "active",
  parameterConfiguration: {
    memberBankId: reqStr(),
    bankNameArabic: reqStr(),
    bankNameEnglish: reqStr(),
    membershipDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogComplianceFinding = defineCreateObjectAction({
  objectType: objUbfComplianceEvent,
  apiName: "log-compliance-finding",
  displayName: "Log Compliance Finding",
  description: "Record a compliance audit finding against a member bank for a specific rule.",
  status: "active",
  parameterConfiguration: {
    complianceEventId: reqStr(),
    findingSeverity: reqStr(),
    eventDate: reqTs(),
    resolutionStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveComplianceEvent = defineCreateObjectAction({
  objectType: objUbfComplianceEvent,
  apiName: "resolve-compliance-event",
  displayName: "Resolve Compliance Event",
  description: "Mark a compliance event as resolved and optionally record penalty assessment.",
  status: "active",
  parameterConfiguration: {
    complianceEventId: reqStr(),
    findingSeverity: reqStr(),
    eventDate: reqTs(),
    resolutionStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objUbfAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Append an immutable audit ledger entry recording a change to any governed artifact.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    timestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
