import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enrollMemberBank {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bankNameArabic: {
      displayName: 'BankNameArabic';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    bankNameEnglish: {
      displayName: 'BankNameEnglish';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    complianceEventId: {
      displayName: 'ComplianceEventId';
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
    governanceBodyId: {
      displayName: 'GovernanceBodyId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    memberBankId: {
      displayName: 'MemberBankId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    membershipDate: {
      displayName: 'MembershipDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    tierLevel: {
      displayName: 'TierLevel';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Add a new member bank to the federation with tier assignment and membership date.
   */
  export interface Params {
    readonly bankNameArabic: ActionParam.PrimitiveType<'string'>;

    readonly bankNameEnglish: ActionParam.PrimitiveType<'string'>;

    readonly complianceEventId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceBodyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly memberBankId: ActionParam.PrimitiveType<'string'>;

    readonly membershipDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly tierLevel?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Add a new member bank to the federation with tier assignment and membership date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enrollMemberBank.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enrollMemberBank.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Add a new member bank to the federation with tier assignment and membership date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bankNameArabic
 * @param {ActionParam.PrimitiveType<"string">} bankNameEnglish
 * @param {ActionParam.PrimitiveType<"string">} [complianceEventId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [governanceBodyId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} memberBankId
 * @param {ActionParam.PrimitiveType<"timestamp">} membershipDate
 * @param {ActionParam.PrimitiveType<"integer">} [tierLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enrollMemberBank extends ActionDefinition<enrollMemberBank.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enrollMemberBank';
    description: 'Add a new member bank to the federation with tier assignment and membership date.';
    displayName: 'Enroll Member Bank';
    modifiedEntities: {
      UbfMemberBank: {
        created: true;
        modified: false;
      };
    };
    parameters: enrollMemberBank.ParamsDefinition;
    rid: 'ri.action.enroll-member-bank';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enroll-member-bank';

    signatures: enrollMemberBank.Signatures;
  };
  apiName: 'enrollMemberBank';
  type: 'action';
  unsanitizedApiName: 'enroll-member-bank';
  osdkMetadata: typeof $osdkMetadata;
}

export const enrollMemberBank: enrollMemberBank = {
  apiName: 'enrollMemberBank',
  type: 'action',
  unsanitizedApiName: 'enroll-member-bank',
  osdkMetadata: $osdkMetadata,
};
