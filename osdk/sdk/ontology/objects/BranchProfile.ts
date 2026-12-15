import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { StaffingSchedule } from './StaffingSchedule.js';
import type { PerformanceReport } from './PerformanceReport.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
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

export namespace BranchProfile {
  export type PropertyKeys =
    | 'branchId'
    | 'branchName'
    | 'createdAt'
    | 'egressPermitted'
    | 'entryId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'regionCode'
    | 'staffCapacity'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly entries: $SingleLinkAccessor<AuditLedgerEntry>;
    readonly reports: PerformanceReport.ObjectSet;
    readonly schedules: StaffingSchedule.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BranchId'
     */
    readonly branchId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BranchName'
     */
    readonly branchName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntryId'
     */
    readonly entryId: $PropType['string'] | undefined;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegionCode'
     */
    readonly regionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StaffCapacity'
     */
    readonly staffCapacity: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<BranchProfile, BranchProfile.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BranchProfile.Props = keyof BranchProfile.Props,
  > = $Osdk.Instance<BranchProfile, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BranchProfile.Props = keyof BranchProfile.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BranchProfile extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BranchProfile';
  primaryKeyApiName: 'branchId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BranchProfile.ObjectSet;
    props: BranchProfile.Props;
    linksType: BranchProfile.Links;
    strictProps: BranchProfile.StrictProps;
    requiredProps: 'branchId';
    apiName: 'BranchProfile';
    description: 'The master record for a financial or insurance services branch.';
    displayName: 'Branch Profile';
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
      entries: $ObjectMetadata.Link<AuditLedgerEntry, false>;
      reports: $ObjectMetadata.Link<PerformanceReport, true>;
      schedules: $ObjectMetadata.Link<StaffingSchedule, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'branchId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BranchId'
       */
      branchId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BranchName'
       */
      branchName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntryId'
       */
      entryId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegionCode'
       */
      regionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StaffCapacity'
       */
      staffCapacity: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.BranchProfile';
    status: 'ACTIVE';
    titleProperty: 'branchId';
    type: 'object';
    visibility: undefined;
  };
}

export const BranchProfile = {
  type: 'object',
  apiName: 'BranchProfile',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'branchId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BranchProfile',
  },
} satisfies BranchProfile & { internalDoNotUseMetadata: { rid: string } } as BranchProfile;
