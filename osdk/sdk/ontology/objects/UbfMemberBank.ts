import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { UbfRegulatoryRule } from './UbfRegulatoryRule.js';
import type { UbfComplianceEvent } from './UbfComplianceEvent.js';
import type { UbfGovernanceBody } from './UbfGovernanceBody.js';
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

export namespace UbfMemberBank {
  export type PropertyKeys =
    | 'bankNameArabic'
    | 'bankNameEnglish'
    | 'complianceEventId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceBodyId'
    | 'governanceStatus'
    | 'isActive'
    | 'memberBankId'
    | 'membershipDate'
    | 'tierLevel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly complianceEvents: $SingleLinkAccessor<UbfComplianceEvent>;
    readonly governanceBodies: $SingleLinkAccessor<UbfGovernanceBody>;
    readonly issuedRules: UbfRegulatoryRule.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BankNameArabic'
     */
    readonly bankNameArabic: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BankNameEnglish'
     */
    readonly bankNameEnglish: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComplianceEventId'
     */
    readonly complianceEventId: $PropType['string'] | undefined;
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
     *   display name: 'GovernanceBodyId'
     */
    readonly governanceBodyId: $PropType['string'] | undefined;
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
     *   display name: 'MemberBankId'
     */
    readonly memberBankId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MembershipDate'
     */
    readonly membershipDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TierLevel'
     */
    readonly tierLevel: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<UbfMemberBank, UbfMemberBank.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof UbfMemberBank.Props = keyof UbfMemberBank.Props,
  > = $Osdk.Instance<UbfMemberBank, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof UbfMemberBank.Props = keyof UbfMemberBank.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface UbfMemberBank extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'UbfMemberBank';
  primaryKeyApiName: 'memberBankId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: UbfMemberBank.ObjectSet;
    props: UbfMemberBank.Props;
    linksType: UbfMemberBank.Links;
    strictProps: UbfMemberBank.StrictProps;
    requiredProps: 'memberBankId';
    apiName: 'UbfMemberBank';
    description: 'A licensed bank that is a member of the UAE Banks Federation.';
    displayName: 'UBF Member Bank';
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
      complianceEvents: $ObjectMetadata.Link<UbfComplianceEvent, false>;
      governanceBodies: $ObjectMetadata.Link<UbfGovernanceBody, false>;
      issuedRules: $ObjectMetadata.Link<UbfRegulatoryRule, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'memberBankId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BankNameArabic'
       */
      bankNameArabic: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BankNameEnglish'
       */
      bankNameEnglish: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComplianceEventId'
       */
      complianceEventId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernanceBodyId'
       */
      governanceBodyId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'MemberBankId'
       */
      memberBankId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MembershipDate'
       */
      membershipDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TierLevel'
       */
      tierLevel: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.UbfMemberBank';
    status: 'ACTIVE';
    titleProperty: 'memberBankId';
    type: 'object';
    visibility: undefined;
  };
}

export const UbfMemberBank = {
  type: 'object',
  apiName: 'UbfMemberBank',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'memberBankId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.UbfMemberBank',
  },
} satisfies UbfMemberBank & { internalDoNotUseMetadata: { rid: string } } as UbfMemberBank;
