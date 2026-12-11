import type TEntityNameKeys from '../../../api-platform/app-entities/app-entities-types/t-entity-key-names';
import type { TEntityPlacement } from '../../../app-hook-helpers/entity-search-params-in-local-storage.hook';

export type TModalCommandDirect = {
  onExecutionComplete: () => void;
  entityNameKey: TEntityNameKeys;
  entityPlacement?: TEntityPlacement;
};

export type TModalCommandDirectDescription = {
  Component: React.FC<TModalCommandDirect>;
  activationMethod: 'one-item' | 'many-items' | 'not-selected';
  title: string;
};
