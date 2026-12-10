import { getArrayAsStringConst } from '../../app-helpers/get-array-as-string-const';
import type TypeGuard from '../../app-types/type-guard';

const popupEntityToolName = getArrayAsStringConst(
  'create',
  'update',
  'remove',
  'report',
  'filterSettingsOff'
);

type TPopupEntityToolName = (typeof popupEntityToolName)[number];

const modalCommandDialogEntityToolName = getArrayAsStringConst('reloadImage');

type TModalCommandDialogEntityToolName =
  (typeof modalCommandDialogEntityToolName)[number];

const modalCommandDirectEntityToolName = getArrayAsStringConst(
  'direct-refresh',
  'direct-filter-all-off',
  'direct-sort-all-off'
);

type TModalCommandDirectEntityToolName =
  (typeof modalCommandDirectEntityToolName)[number];

type TEntityToolName =
  | TPopupEntityToolName
  | TModalCommandDialogEntityToolName
  | TModalCommandDirectEntityToolName;

export default TEntityToolName;

export type {
  TPopupEntityToolName,
  TModalCommandDialogEntityToolName,
  TModalCommandDirectEntityToolName
};

export const isEntityToolName: TypeGuard<TEntityToolName> = (
  value: unknown
): value is TEntityToolName => {
  return (
    typeof value === 'string' &&
    (popupEntityToolName.includes(value as TPopupEntityToolName) ||
      modalCommandDialogEntityToolName.includes(
        value as TModalCommandDialogEntityToolName
      ) ||
      modalCommandDirectEntityToolName.includes(
        value as TModalCommandDirectEntityToolName
      ))
  );
};

export const popupCheckQueryToolName = [
  'create' satisfies TEntityToolName,
  'update' satisfies TEntityToolName
];
