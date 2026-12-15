import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueInvestmentPermit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expiryDate: {
      displayName: 'ExpiryDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    investmentAmount: {
      displayName: 'InvestmentAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    issuedDate: {
      displayName: 'IssuedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    permitNumber: {
      displayName: 'PermitNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sectorCode: {
      displayName: 'SectorCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create a new MIC investment permit record linked to a company registration, setting expiry and sector classification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly investmentAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly issuedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly permitNumber: ActionParam.PrimitiveType<'string'>;

    readonly sectorCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new MIC investment permit record linked to a company registration, setting expiry and sector classification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueInvestmentPermit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueInvestmentPermit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new MIC investment permit record linked to a company registration, setting expiry and sector classification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} expiryDate
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [investmentAmount]
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedDate
 * @param {ActionParam.PrimitiveType<"string">} permitNumber
 * @param {ActionParam.PrimitiveType<"string">} [sectorCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueInvestmentPermit extends ActionDefinition<issueInvestmentPermit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueInvestmentPermit';
    description: 'Create a new MIC investment permit record linked to a company registration, setting expiry and sector classification.';
    displayName: 'Issue Investment Permit';
    modifiedEntities: {
      InvestmentPermit: {
        created: true;
        modified: false;
      };
    };
    parameters: issueInvestmentPermit.ParamsDefinition;
    rid: 'ri.action.issue-investment-permit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-investment-permit';

    signatures: issueInvestmentPermit.Signatures;
  };
  apiName: 'issueInvestmentPermit';
  type: 'action';
  unsanitizedApiName: 'issue-investment-permit';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueInvestmentPermit: issueInvestmentPermit = {
  apiName: 'issueInvestmentPermit',
  type: 'action',
  unsanitizedApiName: 'issue-investment-permit',
  osdkMetadata: $osdkMetadata,
};
