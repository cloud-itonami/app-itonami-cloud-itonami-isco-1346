export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-1346" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-134-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.branchopsisco1346" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco1346" as const;
export const ONTOLOGY_DISPLAY_NAME = "Financial Branch Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 1346 branch management covering staffing, performance, correspondence, compliance, and audit-ledger operations under a governor-gated actor model." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/branch-ops-isco-1346-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StaffingSchedule": "scheduleId",
  "PerformanceReport": "reportId",
  "CustomerCorrespondence": "correspondenceId",
  "ComplianceFlag": "flagId",
  "AuditLedgerEntry": "entryId",
  "BranchProfile": "branchId"
} as const;
export const ACTION_BINDINGS = {
  "propose-staffing-schedule": {
    "objectType": "StaffingSchedule",
    "primaryKey": "scheduleId"
  },
  "approve-staffing-schedule": {
    "objectType": "StaffingSchedule",
    "primaryKey": "scheduleId"
  },
  "generate-performance-report": {
    "objectType": "PerformanceReport",
    "primaryKey": "reportId"
  },
  "draft-customer-correspondence": {
    "objectType": "CustomerCorrespondence",
    "primaryKey": "correspondenceId"
  },
  "raise-compliance-flag": {
    "objectType": "ComplianceFlag",
    "primaryKey": "flagId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
