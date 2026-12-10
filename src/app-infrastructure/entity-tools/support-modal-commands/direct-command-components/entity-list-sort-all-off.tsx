import { type FC } from 'react';
import type { TModalCommandDirect } from '../types/t-modal-command-direct-description';
import { ENTITY_SORT_PARAM_KEY_LIST_MAP } from '../../../../domain/el-if-tech-delivery/const/entity-sort-param-key-list-map';
import { useEntityListSearchAllOff } from './helpers/use-entity-list-search-all-off';

export const EntityListSortAllOff: FC<TModalCommandDirect> = ({
  entityNameKey,
  entityPlacement = 'page',
  onExecutionComplete
}) => {
  useEntityListSearchAllOff({
    entityNameKey,
    entityPlacement,
    kindGetParams: 'sort',
    entitySearchParamKeys: [...ENTITY_SORT_PARAM_KEY_LIST_MAP[entityNameKey]],
    onExecutionComplete
  });

  return null;
};
