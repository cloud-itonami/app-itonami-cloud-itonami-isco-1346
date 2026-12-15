import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PerformanceReport } from './PerformanceReport.js';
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

export namespace CustomerCorrespondence {
  export type PropertyKeys =
    | 'bodyDraft'
    | 'correspondenceId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'reportId'
    | 'requiresHumanReview'
    | 'sentAt'
    | 'subjectLine'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly report: $SingleLinkAccessor<PerformanceReport>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BodyDraft'
     */
    readonly bodyDraft: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CorrespondenceId'
     */
    readonly correspondenceId: $PropType['string'];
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
     *   display name: 'ReportId'
     */
    readonly reportId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresHumanReview'
     */
    readonly requiresHumanReview: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SentAt'
     */
    readonly sentAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubjectLine'
     */
    readonly subjectLine: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CustomerCorrespondence, CustomerCorrespondence.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CustomerCorrespondence.Props = keyof CustomerCorrespondence.Props,
  > = $Osdk.Instance<CustomerCorrespondence, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CustomerCorrespondence.Props = keyof CustomerCorrespondence.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CustomerCorrespondence extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CustomerCorrespondence';
  primaryKeyApiName: 'correspondenceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CustomerCorrespondence.ObjectSet;
    props: CustomerCorrespondence.Props;
    linksType: CustomerCorrespondence.Links;
    strictProps: CustomerCorrespondence.StrictProps;
    requiredProps: 'correspondenceId';
    apiName: 'CustomerCorrespondence';
    description: 'A drafted or sent communication to a customer regarding branch services.';
    displayName: 'Customer Correspondence';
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
      report: $ObjectMetadata.Link<PerformanceReport, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'correspondenceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BodyDraft'
       */
      bodyDraft: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CorrespondenceId'
       */
      correspondenceId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'ReportId'
       */
      reportId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresHumanReview'
       */
      requiresHumanReview: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SentAt'
       */
      sentAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubjectLine'
       */
      subjectLine: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CustomerCorrespondence';
    status: 'ACTIVE';
    titleProperty: 'correspondenceId';
    type: 'object';
    visibility: undefined;
  };
}

export const CustomerCorrespondence = {
  type: 'object',
  apiName: 'CustomerCorrespondence',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'correspondenceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CustomerCorrespondence',
  },
} satisfies CustomerCorrespondence & { internalDoNotUseMetadata: { rid: string } } as CustomerCorrespondence;
