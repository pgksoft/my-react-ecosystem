import type { IEntityMember } from '../../api-platform/app-entities/entity-member/entity-member';
import isPlainObject from '../../app-helpers/is-plain-object';
import type TypeGuard from '../../app-types/type-guard';
import type { TModalCommandDialogDescription } from '../../modal-commands/t-modal-command-dialog/t-modal-command-dialog-description';
import type TEntityToolName from './t-entity-tool-names';
import type {
  TModalCommandDialogEntityToolName,
  TPopupEntityToolName
} from './t-entity-tool-names';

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

type TEntityToolTypes<K extends TEntityToolName> =
  K extends TPopupEntityToolName
    ? TEntityToolPopup
    : K extends TModalCommandDialogEntityToolName
      ? TEntityToolModalCommandDialog
      : never;

export default TEntityToolTypes;
