import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace catalogStatutoryProvision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveDate: {
      displayName: 'EffectiveDate';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAmended: {
      displayName: 'IsAmended';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    provisionNumber: {
      displayName: 'ProvisionNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    statuteName: {
      displayName: 'StatuteName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    summaryText: {
      displayName: 'SummaryText';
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
   * Add or update a statutory provision record from the Myanmar Companies Law 2017 or related investment legislation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAmended?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly provisionNumber: ActionParam.PrimitiveType<'string'>;

    readonly statuteName: ActionParam.PrimitiveType<'string'>;

    readonly summaryText?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Add or update a statutory provision record from the Myanmar Companies Law 2017 or related investment legislation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: catalogStatutoryProvision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<catalogStatutoryProvision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Add or update a statutory provision record from the Myanmar Companies Law 2017 or related investment legislation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} effectiveDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAmended]
 * @param {ActionParam.PrimitiveType<"string">} provisionNumber
 * @param {ActionParam.PrimitiveType<"string">} statuteName
 * @param {ActionParam.PrimitiveType<"string">} [summaryText]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface catalogStatutoryProvision extends ActionDefinition<catalogStatutoryProvision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'catalogStatutoryProvision';
    description: 'Add or update a statutory provision record from the Myanmar Companies Law 2017 or related investment legislation.';
    displayName: 'Catalog Statutory Provision';
    modifiedEntities: {
      StatutoryProvision: {
        created: true;
        modified: false;
      };
    };
    parameters: catalogStatutoryProvision.ParamsDefinition;
    rid: 'ri.action.catalog-statutory-provision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'catalog-statutory-provision';

    signatures: catalogStatutoryProvision.Signatures;
  };
  apiName: 'catalogStatutoryProvision';
  type: 'action';
  unsanitizedApiName: 'catalog-statutory-provision';
  osdkMetadata: typeof $osdkMetadata;
}

export const catalogStatutoryProvision: catalogStatutoryProvision = {
  apiName: 'catalogStatutoryProvision',
  type: 'action',
  unsanitizedApiName: 'catalog-statutory-provision',
  osdkMetadata: $osdkMetadata,
};
