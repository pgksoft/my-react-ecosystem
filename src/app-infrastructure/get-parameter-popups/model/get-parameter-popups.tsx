/* eslint-disable @typescript-eslint/no-unused-expressions */
import React from 'react';
import useGetPopupState from '../hooks/get-popup-state.hook';
import choicePopupCreate from '../dialog-create/const/choice-popup-create';
import DialogPopupWrapper from './dialog-popup-wrapper';
import { TGetParameters } from '../../../_hooks/get-parameter.hooks/get-parameters-type/t-get-parameters';
import WITHOUT_DIALOG_PARAMETERS from '../const/without-dialog-parameters';
import setCascadeReturnParameters from '../helpers/set-cascade-return-parameters';
import CreateDialogWrapper from '../dialog-create/model/create-dialog-wrapper';
import choicePopupDetail from '../dialog-detail/const/choice-popup-detail';
import DetailDialogWrapper from '../dialog-detail/model/detail-dialog-wrapper';
import choicePopupRemove from '../dialog-remove/const/choice-popup-remove';
import RemoveDialogWrapper from '../dialog-remove/model/remove-dialog-wrapper';
import {
  getEntityNameKeyFromDialogCreateRoutes,
  isDialogCreateRouter
} from '../dialog-create/const/dialog-create-routes';
import {
  getEntityNameKeyFromDialogDetailRoutes,
  isDialogDetailRouter
} from '../dialog-detail/const/dialog-detail-routes';
import {
  getEntityNameKeyFromDialogRemoveRoutes,
  isDialogRemoveRouter
} from '../dialog-remove/const/dialog-remove-routes';
import buildQueryString from '../../../_hooks/get-parameter.hooks/helpers/build-query-string';
import { omitKeys } from '../../app-helpers/omit-keys';
import {
  getEntityNameKeyFromPopupListRoutes,
  isPopupListRouter
} from '../dialog-list/const/popup-list-routes';
import choicePopupList from '../dialog-list/const/choice-popup-list';
import ListDialogWrapper from '../dialog-list/model/list-dialog-wrapper';
import type { TEntityPlacement } from '../../app-hook-helpers/entity-search-params-in-local-storage.hook';
import { isReturnPopup } from '../helpers/is-return-popup';
import useEntitySearchParamsInLocalStorage from '../../app-hook-helpers/entity-search-params-in-local-storage.hook';
import { getResolvedListSearchParams } from '../helpers/get-resolved-list-search-params';

const GetParameterPopups = () => {
  const {
    pathname,
    query,
    mountedPopup: popup,
    isOpened,
    returnPopup
  } = useGetPopupState();

  const { setLocalStorageKey, getSearchParams } =
    useEntitySearchParamsInLocalStorage({});

  if (!popup) return null;

  // cascade return parameters
  const returnParameters: TGetParameters = {};

  setCascadeReturnParameters({
    returnParameters,
    returnPopup
  });

  const entityPlacement: TEntityPlacement =
    (isReturnPopup(returnParameters) && 'popup') || 'page';

  if (isDialogCreateRouter(popup)) {
    const ComponentCreate = choicePopupCreate[popup];
    const entityNameKeyPopup = getEntityNameKeyFromDialogCreateRoutes(popup);
    if (!entityNameKeyPopup || !ComponentCreate) return null;
    const listSearchParameters =
      (entityPlacement === 'page' &&
        getResolvedListSearchParams({
          entityNameKey: entityNameKeyPopup,
          entityPlacement,
          setLocalStorageKey,
          getSearchParams
        })) ||
      {};
    const returnUrl = buildQueryString(pathname, {
      ...listSearchParameters,
      ...returnParameters
    });
    return (
      <DialogPopupWrapper
        open={isOpened}
        returnUrl={returnUrl}
        entityDialogsFieldsKey={popup}
        fullWidth={ComponentCreate.fullWidth}
        maxWidth={ComponentCreate.maxWidth}
      >
        <CreateDialogWrapper
          ComponentCreate={ComponentCreate}
          returnUrl={returnUrl}
          entityNameKeyPopup={entityNameKeyPopup}
          entityDialogsFieldsKey={popup}
        />
      </DialogPopupWrapper>
    );
  }

  if (isDialogDetailRouter(popup)) {
    const ComponentDetail = choicePopupDetail[popup];
    const entityNameKeyPopup = getEntityNameKeyFromDialogDetailRoutes(popup);
    if (!entityNameKeyPopup || !ComponentDetail) return null;
    const listSearchParameters =
      (entityPlacement === 'page' &&
        getResolvedListSearchParams({
          entityNameKey: entityNameKeyPopup,
          entityPlacement,
          setLocalStorageKey,
          getSearchParams
        })) ||
      {};
    const returnUrl = buildQueryString(pathname, {
      ...listSearchParameters,
      ...returnParameters
    });
    return (
      <DialogPopupWrapper
        open={isOpened}
        returnUrl={returnUrl}
        entityDialogsFieldsKey={popup}
        fullWidth={ComponentDetail.fullWidth}
        maxWidth={ComponentDetail.maxWidth}
      >
        <DetailDialogWrapper
          ComponentDetail={ComponentDetail}
          returnUrl={returnUrl}
          entityNameKeyPopup={entityNameKeyPopup}
          entityDialogsFieldsKey={popup}
        />
      </DialogPopupWrapper>
    );
  }

  if (isDialogRemoveRouter(popup)) {
    const ComponentRemove = choicePopupRemove[popup];
    const entityNameKeyPopup = getEntityNameKeyFromDialogRemoveRoutes(popup);
    if (!entityNameKeyPopup || !ComponentRemove) return null;
    const returnUrl = buildQueryString(pathname, {
      ...omitKeys(query, WITHOUT_DIALOG_PARAMETERS),
      ...returnParameters
    });
    return (
      <DialogPopupWrapper
        open={isOpened}
        returnUrl={returnUrl}
        fullWidth={ComponentRemove.fullWidth}
        maxWidth={ComponentRemove.maxWidth}
      >
        <RemoveDialogWrapper
          ComponentRemove={ComponentRemove}
          returnUrl={returnUrl}
          entityNameKeyPopup={entityNameKeyPopup}
        />
      </DialogPopupWrapper>
    );
  }

  if (isPopupListRouter(popup)) {
    const ComponentList = choicePopupList[popup];
    const entityNameKeyPopup = getEntityNameKeyFromPopupListRoutes(popup);
    if (!entityNameKeyPopup || !ComponentList) return null;
    const returnUrl = buildQueryString(pathname, {
      ...returnParameters
    });
    return (
      <DialogPopupWrapper
        open={isOpened}
        returnUrl={returnUrl}
        fullWidth={ComponentList.fullWidth}
        maxWidth={ComponentList.maxWidth}
      >
        <ListDialogWrapper
          popupList={ComponentList}
          entityNameKeyPopup={entityNameKeyPopup}
          returnUrl={returnUrl}
          returnPopup={popup}
        />
      </DialogPopupWrapper>
    );
  }

  return null;
};

export default GetParameterPopups;
