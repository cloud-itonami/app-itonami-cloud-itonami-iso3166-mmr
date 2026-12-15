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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-mmr under ADR-2608130100 and ADR-0093.",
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

export const objCompanyRegistration = defineObject({
  apiName: "CompanyRegistration",
  displayName: "Company Registration",
  pluralDisplayName: "Company Registrations",
  description: "A company registered via Myanmar Companies Online (MyCO) under the Myanmar Companies Law 2017, administered by DICA.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    companyName: str(),
    registrationDate: ts(),
    companyType: str(),
    paidUpCapital: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInvestmentPermit = defineObject({
  apiName: "InvestmentPermit",
  displayName: "Investment Permit",
  pluralDisplayName: "Investment Permits",
  description: "An investment permit or endorsement issued by the Myanmar Investment Commission (MIC) authorizing foreign or domestic investment activity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    permitNumber: str(),
    issuedDate: ts(),
    expiryDate: ts(),
    investmentAmount: dbl(),
    sectorCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnnualReturnFiling = defineObject({
  apiName: "AnnualReturnFiling",
  displayName: "Annual Return Filing",
  pluralDisplayName: "Annual Return Filings",
  description: "A statutory Annual Return filing submitted to DICA, subject to the 28-day late-fee grace window compliance gate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filingDate: ts(),
    dueDate: ts(),
    isLate: bool(),
    lateFeeAmount: dbl(),
    complianceStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatutoryProvision = defineObject({
  apiName: "StatutoryProvision",
  displayName: "Statutory Provision",
  pluralDisplayName: "Statutory Provisions",
  description: "A codified legal provision from the Myanmar Companies Law 2017 or related investment statutes, cataloged for compliance rule derivation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    provisionNumber: str(),
    statuteName: str(),
    effectiveDate: ts(),
    isAmended: bool(),
    summaryText: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGate = defineObject({
  apiName: "ComplianceGate",
  displayName: "Compliance Gate",
  pluralDisplayName: "Compliance Gates",
  description: "A rule-based validation gate that evaluates filings against statutory provisions, such as the Annual Return late-fee grace window check.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateName: str(),
    graceWindowDays: int(),
    isActive: bool(),
    lastEvaluatedAt: ts(),
    passRate: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAuthority = defineObject({
  apiName: "RegulatoryAuthority",
  displayName: "Regulatory Authority",
  pluralDisplayName: "Regulatory Authoritys",
  description: "A Myanmar government body with market-entry oversight authority, such as DICA or MIC.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    authorityName: str(),
    parentMinistry: str(),
    establishedYear: int(),
    jurisdictionScope: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCompanyRegistrationHasFiling = defineLink({
  apiName: "companyRegistrationHasFiling",
  one: {
    object: objCompanyRegistration,
    metadata: {
      apiName: "filingRecords",
      displayName: "filingRecords",
      pluralDisplayName: "filingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnnualReturnFiling,
    metadata: {
      apiName: "registeredCompany",
      displayName: "registeredCompany",
      pluralDisplayName: "registeredCompany",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCompanyRegistrationHoldsPermit = defineLink({
  apiName: "companyRegistrationHoldsPermit",
  one: {
    object: objCompanyRegistration,
    metadata: {
      apiName: "permitRecords",
      displayName: "permitRecords",
      pluralDisplayName: "permitRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInvestmentPermit,
    metadata: {
      apiName: "registeredCompany",
      displayName: "registeredCompany",
      pluralDisplayName: "registeredCompany",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceGateEvaluatesFiling = defineLink({
  apiName: "complianceGateEvaluatesFiling",
  one: {
    object: objComplianceGate,
    metadata: {
      apiName: "evaluatedFilings",
      displayName: "evaluatedFilings",
      pluralDisplayName: "evaluatedFilings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnnualReturnFiling,
    metadata: {
      apiName: "evaluatingGate",
      displayName: "evaluatingGate",
      pluralDisplayName: "evaluatingGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegulatoryAuthorityOverseesRegistration = defineLink({
  apiName: "regulatoryAuthorityOverseesRegistration",
  one: {
    object: objRegulatoryAuthority,
    metadata: {
      apiName: "overseenRegistrations",
      displayName: "overseenRegistrations",
      pluralDisplayName: "overseenRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompanyRegistration,
    metadata: {
      apiName: "overseeingAuthority",
      displayName: "overseeingAuthority",
      pluralDisplayName: "overseeingAuthority",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStatutoryProvisionGovernsGate = defineLink({
  apiName: "statutoryProvisionGovernsGate",
  one: {
    object: objStatutoryProvision,
    metadata: {
      apiName: "governedGates",
      displayName: "governedGates",
      pluralDisplayName: "governedGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceGate,
    metadata: {
      apiName: "governingProvision",
      displayName: "governingProvision",
      pluralDisplayName: "governingProvision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCompany = defineCreateObjectAction({
  objectType: objCompanyRegistration,
  apiName: "register-company",
  displayName: "Register Company",
  description: "Create a new company registration record in the ontology, validating required fields against DICA registration requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    companyName: reqStr(),
    registrationDate: reqTs(),
    companyType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileAnnualReturn = defineCreateObjectAction({
  objectType: objAnnualReturnFiling,
  apiName: "file-annual-return",
  displayName: "File Annual Return",
  description: "Record a new Annual Return filing and trigger the compliance gate evaluation against the 28-day late-fee grace window.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filingDate: reqTs(),
    dueDate: reqTs(),
    isLate: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateComplianceGate = defineCreateObjectAction({
  objectType: objComplianceGate,
  apiName: "evaluate-compliance-gate",
  displayName: "Evaluate Compliance Gate",
  description: "Run the compliance gate logic against all pending Annual Return filings linked to the gate, updating pass/fail status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateName: reqStr(),
    graceWindowDays: reqInt(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueInvestmentPermit = defineCreateObjectAction({
  objectType: objInvestmentPermit,
  apiName: "issue-investment-permit",
  displayName: "Issue Investment Permit",
  description: "Create a new MIC investment permit record linked to a company registration, setting expiry and sector classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    permitNumber: reqStr(),
    issuedDate: reqTs(),
    expiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCatalogStatutoryProvision = defineCreateObjectAction({
  objectType: objStatutoryProvision,
  apiName: "catalog-statutory-provision",
  displayName: "Catalog Statutory Provision",
  description: "Add or update a statutory provision record from the Myanmar Companies Law 2017 or related investment legislation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    provisionNumber: reqStr(),
    statuteName: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
