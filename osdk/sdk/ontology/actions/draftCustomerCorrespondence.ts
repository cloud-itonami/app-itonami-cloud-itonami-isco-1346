import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace draftCustomerCorrespondence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bodyDraft: {
      displayName: 'BodyDraft';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    correspondenceId: {
      displayName: 'CorrespondenceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    reportId: {
      displayName: 'ReportId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requiresHumanReview: {
      displayName: 'RequiresHumanReview';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sentAt: {
      displayName: 'SentAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    subjectLine: {
      displayName: 'SubjectLine';
      multiplicity: false;
      nullable: false;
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
   * Creates a new draft customer communication for review.
   */
  export interface Params {
    readonly bodyDraft: ActionParam.PrimitiveType<'string'>;

    readonly correspondenceId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reportId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requiresHumanReview?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sentAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly subjectLine: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new draft customer communication for review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: draftCustomerCorrespondence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<draftCustomerCorrespondence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new draft customer communication for review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bodyDraft
 * @param {ActionParam.PrimitiveType<"string">} correspondenceId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [reportId]
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresHumanReview]
 * @param {ActionParam.PrimitiveType<"timestamp">} sentAt
 * @param {ActionParam.PrimitiveType<"string">} subjectLine
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface draftCustomerCorrespondence extends ActionDefinition<draftCustomerCorrespondence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'draftCustomerCorrespondence';
    description: 'Creates a new draft customer communication for review.';
    displayName: 'Draft Customer Correspondence';
    modifiedEntities: {
      CustomerCorrespondence: {
        created: true;
        modified: false;
      };
    };
    parameters: draftCustomerCorrespondence.ParamsDefinition;
    rid: 'ri.action.draft-customer-correspondence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'draft-customer-correspondence';

    signatures: draftCustomerCorrespondence.Signatures;
  };
  apiName: 'draftCustomerCorrespondence';
  type: 'action';
  unsanitizedApiName: 'draft-customer-correspondence';
  osdkMetadata: typeof $osdkMetadata;
}

export const draftCustomerCorrespondence: draftCustomerCorrespondence = {
  apiName: 'draftCustomerCorrespondence',
  type: 'action',
  unsanitizedApiName: 'draft-customer-correspondence',
  osdkMetadata: $osdkMetadata,
};
