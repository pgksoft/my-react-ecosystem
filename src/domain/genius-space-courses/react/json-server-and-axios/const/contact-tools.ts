import { TEntityToolList } from '../../../../../app-infrastructure/entity-tools';
import { EntityListRefresh } from '../../../../../app-infrastructure/entity-tools/support-modal-commands/direct-command-components/entity-list-refresh';
import {
  LIST_DIALOG_CREATE_ROUTES,
  LIST_DIALOG_DETAIL_ROUTES,
  LIST_DIALOG_REMOVE_ROUTES,
  LIST_DIALOG_REPORT_ROUTES
} from '../../../../../app-infrastructure/get-parameter-popups';
import TITLES_CONTACT from './titles';

const CONTACT_TOOLS = {
  'direct-refresh': {
    toolType: 'entity-direct-command',
    description: {
      Component: EntityListRefresh,
      title: TITLES_CONTACT.refresh,
      activationMethod: 'not-selected'
    }
  },
  create: {
    toolType: 'entity-popup',
    popup: LIST_DIALOG_CREATE_ROUTES.contact,
    title: TITLES_CONTACT.create
  },
  update: {
    toolType: 'entity-popup',
    popup: LIST_DIALOG_DETAIL_ROUTES.contact,
    title: TITLES_CONTACT.update
  },
  remove: {
    toolType: 'entity-popup',
    popup: LIST_DIALOG_REMOVE_ROUTES.contact,
    title: TITLES_CONTACT.remove
  },
  report: {
    toolType: 'entity-popup',
    popup: LIST_DIALOG_REPORT_ROUTES.contact,
    title: TITLES_CONTACT.report
  }
} as const satisfies TEntityToolList;

export default CONTACT_TOOLS;
