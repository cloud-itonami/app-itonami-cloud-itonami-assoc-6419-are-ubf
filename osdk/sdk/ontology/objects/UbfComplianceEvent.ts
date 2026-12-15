import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { UbfMemberBank } from './UbfMemberBank.js';
import type { UbfAuditLedgerEntry } from './UbfAuditLedgerEntry.js';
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

export namespace UbfComplianceEvent {
  export type PropertyKeys =
    | 'complianceEventId'
    | 'createdAt'
    | 'egressPermitted'
    | 'eventDate'
    | 'executionMode'
    | 'findingSeverity'
    | 'governanceStatus'
    | 'isResolved'
    | 'ledgerEntryId'
    | 'penaltyAmount'
    | 'resolutionStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditEntries: $SingleLinkAccessor<UbfAuditLedgerEntry>;
    readonly relatedBanks: UbfMemberBank.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ComplianceEventId'
     */
    readonly complianceEventId: $PropType['string'];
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
     *   display name: 'EventDate'
     */
    readonly eventDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FindingSeverity'
     */
    readonly findingSeverity: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsResolved'
     */
    readonly isResolved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LedgerEntryId'
     */
    readonly ledgerEntryId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PenaltyAmount'
     */
    readonly penaltyAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResolutionStatus'
     */
    readonly resolutionStatus: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<UbfComplianceEvent, UbfComplianceEvent.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof UbfComplianceEvent.Props = keyof UbfComplianceEvent.Props,
  > = $Osdk.Instance<UbfComplianceEvent, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof UbfComplianceEvent.Props = keyof UbfComplianceEvent.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface UbfComplianceEvent extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'UbfComplianceEvent';
  primaryKeyApiName: 'complianceEventId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: UbfComplianceEvent.ObjectSet;
    props: UbfComplianceEvent.Props;
    linksType: UbfComplianceEvent.Links;
    strictProps: UbfComplianceEvent.StrictProps;
    requiredProps: 'complianceEventId';
    apiName: 'UbfComplianceEvent';
    description: 'An audit or compliance finding against a member bank regarding a specific regulatory rule.';
    displayName: 'UBF Compliance Event';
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
      auditEntries: $ObjectMetadata.Link<UbfAuditLedgerEntry, false>;
      relatedBanks: $ObjectMetadata.Link<UbfMemberBank, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'complianceEventId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ComplianceEventId'
       */
      complianceEventId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'EventDate'
       */
      eventDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FindingSeverity'
       */
      findingSeverity: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsResolved'
       */
      isResolved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LedgerEntryId'
       */
      ledgerEntryId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PenaltyAmount'
       */
      penaltyAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResolutionStatus'
       */
      resolutionStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.UbfComplianceEvent';
    status: 'ACTIVE';
    titleProperty: 'complianceEventId';
    type: 'object';
    visibility: undefined;
  };
}

export const UbfComplianceEvent = {
  type: 'object',
  apiName: 'UbfComplianceEvent',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'complianceEventId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.UbfComplianceEvent',
  },
} satisfies UbfComplianceEvent & { internalDoNotUseMetadata: { rid: string } } as UbfComplianceEvent;
