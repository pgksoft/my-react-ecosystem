import type { Breakpoint } from '@mui/material';
import type { IEntityMember } from '../../../api-platform/app-entities/entity-member/entity-member';
import type { TFormDtoKey } from '../../../app-helpers/form-dto-serialization';
import type TUnknownRecord from '../../../app-types/t-unknown-record';

export type TModalCommandDetailDialog<T extends IEntityMember> = {
  entity?: T;
  onDtoReady: (dto: FormData | TUnknownRecord | null) => void;
};

export type TModalCommandDialogDescription<T extends IEntityMember> = {
  Component: React.FC<TModalCommandDetailDialog<T>>;
  activationMethod: 'one-item' | 'many-items' | 'not-selected';
  apiUrl: string;
  title: string;
  titleSuccess: string;
  commandConfirmTitle: string;
  entityDialogsFieldsKey: TFormDtoKey;
  fullWidth?: boolean;
  maxWidth?: false | Breakpoint;
};
