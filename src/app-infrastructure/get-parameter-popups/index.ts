import LIST_DIALOG_CREATE_ROUTES, {
  type TValueOfListDialogCreateRoutes
} from './dialog-create/const/dialog-create-routes';
import LIST_DIALOG_DETAIL_ROUTES, {
  type TValueOfListDialogDetailRoutes
} from './dialog-detail/const/dialog-detail-routes';
import LIST_DIALOG_REMOVE_ROUTES from './dialog-remove/const/dialog-remove-routes';
import LIST_DIALOG_REPORT_ROUTES from './dialog-report/const/dialog-report-routes';
import {
  LIST_POPUP_LIST_ROUTES,
  type TPopupFilteredListRoute,
  type TPopupListRoute
} from './dialog-list/const/popup-list-routes';

export {
  LIST_POPUP_LIST_ROUTES,
  LIST_DIALOG_CREATE_ROUTES,
  LIST_DIALOG_REMOVE_ROUTES,
  LIST_DIALOG_DETAIL_ROUTES,
  LIST_DIALOG_REPORT_ROUTES
};

export type {
  TValueOfListDialogCreateRoutes,
  TValueOfListDialogDetailRoutes,
  TPopupListRoute,
  TPopupFilteredListRoute
};
