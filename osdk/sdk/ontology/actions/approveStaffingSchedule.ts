import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveStaffingSchedule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    branchCode: {
      displayName: 'BranchCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    headcountApproved: {
      displayName: 'HeadcountApproved';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    headcountProposed: {
      displayName: 'HeadcountProposed';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scheduleId: {
      displayName: 'ScheduleId';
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
   * Marks a proposed staffing schedule as approved by the governor.
   */
  export interface Params {
    readonly branchCode: ActionParam.PrimitiveType<'string'>;

    readonly branchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly headcountApproved?: ActionParam.PrimitiveType<'integer'> | null;

    readonly headcountProposed: ActionParam.PrimitiveType<'integer'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scheduleId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a proposed staffing schedule as approved by the governor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveStaffingSchedule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveStaffingSchedule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a proposed staffing schedule as approved by the governor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} branchCode
 * @param {ActionParam.PrimitiveType<"string">} [branchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} effectiveDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [headcountApproved]
 * @param {ActionParam.PrimitiveType<"integer">} headcountProposed
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} scheduleId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveStaffingSchedule extends ActionDefinition<approveStaffingSchedule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveStaffingSchedule';
    description: 'Marks a proposed staffing schedule as approved by the governor.';
    displayName: 'Approve Staffing Schedule';
    modifiedEntities: {
      StaffingSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: approveStaffingSchedule.ParamsDefinition;
    rid: 'ri.action.approve-staffing-schedule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-staffing-schedule';

    signatures: approveStaffingSchedule.Signatures;
  };
  apiName: 'approveStaffingSchedule';
  type: 'action';
  unsanitizedApiName: 'approve-staffing-schedule';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveStaffingSchedule: approveStaffingSchedule = {
  apiName: 'approveStaffingSchedule',
  type: 'action',
  unsanitizedApiName: 'approve-staffing-schedule',
  osdkMetadata: $osdkMetadata,
};
