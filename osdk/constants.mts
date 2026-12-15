export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-mmr" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.myanmarmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Mmr" as const;
export const ONTOLOGY_DISPLAY_NAME = "Myanmar Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Myanmar public-sector market-entry compliance covering company registration, investment permits, and Annual Return filing obligations under DICA and MIC oversight." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/myanmar-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CompanyRegistration": "entityId",
  "InvestmentPermit": "entityId",
  "AnnualReturnFiling": "entityId",
  "StatutoryProvision": "entityId",
  "ComplianceGate": "entityId",
  "RegulatoryAuthority": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-company": {
    "objectType": "CompanyRegistration",
    "primaryKey": "entityId"
  },
  "file-annual-return": {
    "objectType": "AnnualReturnFiling",
    "primaryKey": "entityId"
  },
  "evaluate-compliance-gate": {
    "objectType": "ComplianceGate",
    "primaryKey": "entityId"
  },
  "issue-investment-permit": {
    "objectType": "InvestmentPermit",
    "primaryKey": "entityId"
  },
  "catalog-statutory-provision": {
    "objectType": "StatutoryProvision",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
