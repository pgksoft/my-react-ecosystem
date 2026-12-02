import { getArrayAsStringConst } from '../../app-helpers/get-array-as-string-const';
import type TypeGuard from '../../app-types/type-guard';

const popupEntityToolName = getArrayAsStringConst(
  'refresh',
  'create',
  'update',
  'remove',
  'report',
  'filterAllOff',
  'filterSettingsOff',
  'sortAllOff'
);

type TPopupEntityToolName = (typeof popupEntityToolName)[number];

const modalCommandDialogEntityToolName = getArrayAsStringConst('reloadImage');

type TModalCommandDialogEntityToolName =
  (typeof modalCommandDialogEntityToolName)[number];

type TEntityToolName = TPopupEntityToolName | TModalCommandDialogEntityToolName;

export default TEntityToolName;

export type { TPopupEntityToolName, TModalCommandDialogEntityToolName };

export const isEntityToolName: TypeGuard<TEntityToolName> = (
  value: unknown
): value is TEntityToolName => {
  return (
    typeof value === 'string' &&
    (popupEntityToolName.includes(value as TPopupEntityToolName) ||
      modalCommandDialogEntityToolName.includes(
        value as TModalCommandDialogEntityToolName
      ))
  );
};

export const popupCheckQueryToolName = [
  'create' satisfies TEntityToolName,
  'update' satisfies TEntityToolName
];
