import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generatePerformanceReport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    branchId: {
      displayName: 'BranchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    customerSatisfactionScore: {
      displayName: 'CustomerSatisfactionScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    netRevenueYen: {
      displayName: 'NetRevenueYen';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    reportId: {
      displayName: 'ReportId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportingPeriodEnd: {
      displayName: 'ReportingPeriodEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reportingPeriodStart: {
      displayName: 'ReportingPeriodStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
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
   * Produces a new branch performance report for the specified reporting period.
   */
  export interface Params {
    readonly branchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly customerSatisfactionScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly netRevenueYen: ActionParam.PrimitiveType<'double'>;

    readonly reportId: ActionParam.PrimitiveType<'string'>;

    readonly reportingPeriodEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly reportingPeriodStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produces a new branch performance report for the specified reporting period.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generatePerformanceReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generatePerformanceReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produces a new branch performance report for the specified reporting period.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [branchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [customerSatisfactionScore]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} netRevenueYen
 * @param {ActionParam.PrimitiveType<"string">} reportId
 * @param {ActionParam.PrimitiveType<"timestamp">} reportingPeriodEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} reportingPeriodStart
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generatePerformanceReport extends ActionDefinition<generatePerformanceReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generatePerformanceReport';
    description: 'Produces a new branch performance report for the specified reporting period.';
    displayName: 'Generate Performance Report';
    modifiedEntities: {
      PerformanceReport: {
        created: true;
        modified: false;
      };
    };
    parameters: generatePerformanceReport.ParamsDefinition;
    rid: 'ri.action.generate-performance-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-performance-report';

    signatures: generatePerformanceReport.Signatures;
  };
  apiName: 'generatePerformanceReport';
  type: 'action';
  unsanitizedApiName: 'generate-performance-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const generatePerformanceReport: generatePerformanceReport = {
  apiName: 'generatePerformanceReport',
  type: 'action',
  unsanitizedApiName: 'generate-performance-report',
  osdkMetadata: $osdkMetadata,
};
