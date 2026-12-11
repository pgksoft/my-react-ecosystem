import { TITLES_OF_APP } from '../../../../app-infrastructure/app-const/titles-of-app';
import type { TEntityToolList } from '../../../../app-infrastructure/entity-tools';
import { EntityListFilterAllOff } from '../../../../app-infrastructure/entity-tools/support-modal-commands/direct-command-components/entity-list-filter-all-off';
import { EntityListRefresh } from '../../../../app-infrastructure/entity-tools/support-modal-commands/direct-command-components/entity-list-refresh';
import { EntityListSortAllOff } from '../../../../app-infrastructure/entity-tools/support-modal-commands/direct-command-components/entity-list-sort-all-off';
import {
  LIST_DIALOG_CREATE_ROUTES,
  LIST_DIALOG_DETAIL_ROUTES,
  LIST_DIALOG_REMOVE_ROUTES
} from '../../../../app-infrastructure/get-parameter-popups';
import TITLES_DELIVERY_SHOPS from './titles';

const SHOP_TOOLS = {
  'direct-refresh': {
    toolType: 'entity-direct-command',
    description: {
      Component: EntityListRefresh,
      title: TITLES_DELIVERY_SHOPS.refresh,
      activationMethod: 'not-selected'
    }
  },
  create: {
    toolType: 'entity-popup',
    popup: LIST_DIALOG_CREATE_ROUTES.shop,
    title: TITLES_DELIVERY_SHOPS.create
  },
  update: {
    toolType: 'entity-popup',
    popup: LIST_DIALOG_DETAIL_ROUTES.shop,
    title: TITLES_DELIVERY_SHOPS.update
  },
  remove: {
    toolType: 'entity-popup',
    popup: LIST_DIALOG_REMOVE_ROUTES.shop,
    title: TITLES_DELIVERY_SHOPS.remove
  },
  'direct-filter-all-off': {
    toolType: 'entity-direct-command',
    description: {
      Component: EntityListFilterAllOff,
      title: TITLES_OF_APP.filterAllOff,
      activationMethod: 'not-selected'
    }
  },
  'direct-sort-all-off': {
    toolType: 'entity-direct-command',
    description: {
      Component: EntityListSortAllOff,
      title: TITLES_OF_APP.sortAllOff,
      activationMethod: 'not-selected'
    }
  }
} as const satisfies TEntityToolList;

export default SHOP_TOOLS;
