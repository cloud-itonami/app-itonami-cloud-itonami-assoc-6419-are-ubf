import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { UbfRegulatoryRule } from './UbfRegulatoryRule.js';
import type { UbfMemberBank } from './UbfMemberBank.js';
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

export namespace UbfGovernanceBody {
  export type PropertyKeys =
    | 'bodyName'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'formedDate'
    | 'governanceBodyId'
    | 'governanceStatus'
    | 'isActive'
    | 'jurisdictionScope'
    | 'memberCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly overseenRules: UbfRegulatoryRule.ObjectSet;
    readonly representedBanks: UbfMemberBank.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BodyName'
     */
    readonly bodyName: $PropType['string'] | undefined;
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
     *   display name: 'FormedDate'
     */
    readonly formedDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceBodyId'
     */
    readonly governanceBodyId: $PropType['string'];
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
     *   display name: 'JurisdictionScope'
     */
    readonly jurisdictionScope: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MemberCount'
     */
    readonly memberCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<UbfGovernanceBody, UbfGovernanceBody.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof UbfGovernanceBody.Props = keyof UbfGovernanceBody.Props,
  > = $Osdk.Instance<UbfGovernanceBody, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof UbfGovernanceBody.Props = keyof UbfGovernanceBody.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface UbfGovernanceBody extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'UbfGovernanceBody';
  primaryKeyApiName: 'governanceBodyId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: UbfGovernanceBody.ObjectSet;
    props: UbfGovernanceBody.Props;
    linksType: UbfGovernanceBody.Links;
    strictProps: UbfGovernanceBody.StrictProps;
    requiredProps: 'governanceBodyId';
    apiName: 'UbfGovernanceBody';
    description: 'A committee or board within the UAE Banks Federation responsible for rule-making and oversight.';
    displayName: 'UBF Governance Body';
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
      overseenRules: $ObjectMetadata.Link<UbfRegulatoryRule, true>;
      representedBanks: $ObjectMetadata.Link<UbfMemberBank, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'governanceBodyId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BodyName'
       */
      bodyName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FormedDate'
       */
      formedDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceBodyId'
       */
      governanceBodyId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'JurisdictionScope'
       */
      jurisdictionScope: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MemberCount'
       */
      memberCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.UbfGovernanceBody';
    status: 'ACTIVE';
    titleProperty: 'governanceBodyId';
    type: 'object';
    visibility: undefined;
  };
}

export const UbfGovernanceBody = {
  type: 'object',
  apiName: 'UbfGovernanceBody',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'governanceBodyId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.UbfGovernanceBody',
  },
} satisfies UbfGovernanceBody & { internalDoNotUseMetadata: { rid: string } } as UbfGovernanceBody;
