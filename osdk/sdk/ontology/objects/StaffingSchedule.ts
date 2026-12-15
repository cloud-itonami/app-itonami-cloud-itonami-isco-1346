import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BranchProfile } from './BranchProfile.js';
import type { ComplianceFlag } from './ComplianceFlag.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace StaffingSchedule {
  export type PropertyKeys =
    | 'branchCode'
    | 'branchId'
    | 'createdAt'
    | 'effectiveDate'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'headcountApproved'
    | 'headcountProposed'
    | 'isApproved'
    | 'scheduleId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly branch: $SingleLinkAccessor<BranchProfile>;
    readonly complianceFlags: ComplianceFlag.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BranchCode'
     */
    readonly branchCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BranchId'
     */
    readonly branchId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveDate'
     */
    readonly effectiveDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HeadcountApproved'
     */
    readonly headcountApproved: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HeadcountProposed'
     */
    readonly headcountProposed: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsApproved'
     */
    readonly isApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduleId'
     */
    readonly scheduleId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<StaffingSchedule, StaffingSchedule.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StaffingSchedule.Props = keyof StaffingSchedule.Props,
  > = $Osdk.Instance<StaffingSchedule, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StaffingSchedule.Props = keyof StaffingSchedule.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface StaffingSchedule extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'StaffingSchedule';
  primaryKeyApiName: 'scheduleId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: StaffingSchedule.ObjectSet;
    props: StaffingSchedule.Props;
    linksType: StaffingSchedule.Links;
    strictProps: StaffingSchedule.StrictProps;
    requiredProps: 'scheduleId';
    apiName: 'StaffingSchedule';
    description: 'A proposed or approved staffing plan for a branch covering shift assignments and role coverage.';
    displayName: 'Staffing Schedule';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      branch: $ObjectMetadata.Link<BranchProfile, false>;
      complianceFlags: $ObjectMetadata.Link<ComplianceFlag, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'scheduleId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BranchCode'
       */
      branchCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BranchId'
       */
      branchId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveDate'
       */
      effectiveDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HeadcountApproved'
       */
      headcountApproved: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HeadcountProposed'
       */
      headcountProposed: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsApproved'
       */
      isApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduleId'
       */
      scheduleId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.StaffingSchedule';
    status: 'ACTIVE';
    titleProperty: 'scheduleId';
    type: 'object';
    visibility: undefined;
  };
}

export const StaffingSchedule = {
  type: 'object',
  apiName: 'StaffingSchedule',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'scheduleId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.StaffingSchedule',
  },
} satisfies StaffingSchedule & { internalDoNotUseMetadata: { rid: string } } as StaffingSchedule;
