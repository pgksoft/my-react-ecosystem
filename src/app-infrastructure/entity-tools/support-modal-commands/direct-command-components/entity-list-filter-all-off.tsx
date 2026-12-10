import { type FC } from 'react';
import type { TModalCommandDirect } from '../types/t-modal-command-direct-description';
import { ENTITY_SEARCH_PARAM_KEY_LIST_MAP } from '../../../../domain/el-if-tech-delivery/const/entity-search-param-key-list-map';
import { useEntityListSearchAllOff } from './helpers/use-entity-list-search-all-off';

export const EntityListFilterAllOff: FC<TModalCommandDirect> = ({
  entityNameKey,
  entityPlacement = 'page',
  onExecutionComplete
}) => {
  useEntityListSearchAllOff({
    entityNameKey,
    entityPlacement,
    kindGetParams: 'search',
    entitySearchParamKeys: [...ENTITY_SEARCH_PARAM_KEY_LIST_MAP[entityNameKey]],
    onExecutionComplete
  });

  return null;
};
