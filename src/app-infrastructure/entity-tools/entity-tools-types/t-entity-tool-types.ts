import type { IEntityMember } from '../../api-platform/app-entities/entity-member/entity-member';
import isPlainObject from '../../app-helpers/is-plain-object';
import type TypeGuard from '../../app-types/type-guard';
import type { TModalCommandDialogDescription } from '../support-modal-commands/types/t-modal-command-dialog-description';
import type { TModalCommandDirectDescription } from '../support-modal-commands/types/t-modal-command-direct-description';
import type TEntityToolName from './t-entity-tool-names';
import type {
  TModalCommandDialogEntityToolName,
  TModalCommandDirectEntityToolName,
  TPopupEntityToolName
} from './t-entity-tool-names';

// type TToolTypes =
//   | 'entity-popup'
//   | 'entity-modal-command-dialog'
//   | 'entity-direct-command';

export type TEntityToolPopup = {
  toolType: 'entity-popup';
  popup: string;
  title: string;
};

export const isEntityToolPopup: TypeGuard<TEntityToolPopup> = (
  value
): value is TEntityToolPopup => {
  if (!isPlainObject(value)) return false;

  if (
    !('toolType' in value) ||
    typeof value.toolType !== 'string' ||
    value.toolType !== 'entity-popup'
  )
    return false;

  return true;
};

export type TEntityToolModalCommandDialog = {
  toolType: 'entity-modal-command-dialog';
  description: TModalCommandDialogDescription<IEntityMember>;
};

export const isEntityToolModalCommandDialog: TypeGuard<
  TEntityToolModalCommandDialog
> = (value): value is TEntityToolModalCommandDialog => {
  if (!isPlainObject(value)) return false;

  if (
    !('toolType' in value) ||
    typeof value.toolType !== 'string' ||
    value.toolType !== 'entity-modal-command-dialog'
  )
    return false;

  return true;
};

export type TEntityToolDirectCommand = {
  toolType: 'entity-direct-command';
  description: TModalCommandDirectDescription;
};

export const isEntityToolDirectCommand: TypeGuard<TEntityToolDirectCommand> = (
  value
): value is TEntityToolDirectCommand => {
  if (!isPlainObject(value)) return false;

  if (
    !('toolType' in value) ||
    typeof value.toolType !== 'string' ||
    value.toolType !== 'entity-direct-command'
  )
    return false;

  return true;
};

type TEntityToolTypes<K extends TEntityToolName> =
  K extends TPopupEntityToolName
    ? TEntityToolPopup
    : K extends TModalCommandDialogEntityToolName
      ? TEntityToolModalCommandDialog
      : K extends TModalCommandDirectEntityToolName
        ? TEntityToolDirectCommand
        : never;

export default TEntityToolTypes;
