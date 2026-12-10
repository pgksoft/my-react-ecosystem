import React, { FC, useMemo } from 'react';
import { Toolbar } from '@mui/material';
import CHOICE_ENTITY_TOOL_LIST, {
  isChoiceEntityToolListKey
} from '../const/choice-entity-tool-list';
import EntityToolPopupIconButton from './entity-tool-popup-icon-button';
import ChoiceEntityToolIcon from '../const/choice-entity-tool-icon';
import {
  isEntityToolName,
  popupCheckQueryToolName
} from '../../entity-tools-types/t-entity-tool-names';
import TEntityNameKeys from '../../../api-platform/app-entities/app-entities-types/t-entity-key-names';
import useAppSelector from '../../../../store/use-app-selector';
import { selectedEntityItemsSelector } from '../../../../redux-toolkit/selected-entity-items/selected-entity-items-selectors';
import { generateButtonDisabledStrategyMap } from '../helpers/generate-button-disabled-strategy-map';
import useEntitySearchParamsInLocalStorage, {
  type TEntityPlacement
} from '../../../app-hook-helpers/entity-search-params-in-local-storage.hook';
import { mutationEntitySelector } from '../../../../redux-toolkit/mutation-entities/mutation-entities-selectors';
import type { TPopupListRoute } from '../../../get-parameter-popups';
import { ModalCommandDialogButtonWrapper } from '../../../modal-commands/model/modal-command-dialog-button-wrapper';
import getNestedEntityModalDialogCommand from '../../support-modal-commands/get-nested-modal-entity-command';
import useGetPathAndQuery from '../../../../_hooks/get-parameter.hooks/get-path-and-query.hook';
import buildQueryString from '../../../../_hooks/get-parameter.hooks/helpers/build-query-string';
import { omitKeys } from '../../../app-helpers/omit-keys';
import {
  isEntityToolDirectCommand,
  isEntityToolModalCommandDialog,
  isEntityToolPopup
} from '../../entity-tools-types/t-entity-tool-types';
import { ModalCommandDirectButtonWrapper } from '../../../modal-commands/model/modal-command-direct-button-wrapper';
import getNestedDirectEntityCommand from '../../support-modal-commands/get-nested-direct-entity-command';
import { ENTITY_SEARCH_PARAM_KEY_LIST_MAP } from '../../../../domain/el-if-tech-delivery/const/entity-search-param-key-list-map';
import { ENTITY_SORT_PARAM_KEY_LIST_MAP } from '../../../../domain/el-if-tech-delivery/const/entity-sort-param-key-list-map';

type TEntityToolbarProps = {
  entityNameKey: TEntityNameKeys;
  returnPopup?: TPopupListRoute;
  entityPlacement?: TEntityPlacement;
};

const EntityToolbar: FC<TEntityToolbarProps> = ({
  entityNameKey,
  returnPopup,
  entityPlacement = 'page'
}) => {
  const { pathname, query } = useGetPathAndQuery();

  const selectedEntityItems = useAppSelector(selectedEntityItemsSelector)[
    entityNameKey
  ];
  const mutation = useAppSelector(mutationEntitySelector)[entityNameKey];

  const { getSearchParams, setLocalStorageKey } =
    useEntitySearchParamsInLocalStorage({});

  const selectedCount = useMemo(() => {
    return (selectedEntityItems && selectedEntityItems.length) || 0;
  }, [selectedEntityItems]);

  const hasFilters = useMemo(() => {
    setLocalStorageKey({
      entityNameKey,
      entityPlacement,
      kindGetParams: 'search'
    });
    const searchParams = getSearchParams();
    return !(Object.keys(searchParams).length === 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    entityNameKey,
    entityPlacement,
    getSearchParams,
    setLocalStorageKey,
    mutation
  ]);

  const hasSort = useMemo(() => {
    setLocalStorageKey({
      entityNameKey,
      entityPlacement,
      kindGetParams: 'sort'
    });
    const sortParams = getSearchParams();
    return !(Object.keys(sortParams).length === 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    entityNameKey,
    entityPlacement,
    getSearchParams,
    setLocalStorageKey,
    mutation
  ]);

  const clearedQuery = useMemo(() => {
    return omitKeys(query, [
      ...ENTITY_SEARCH_PARAM_KEY_LIST_MAP[entityNameKey],
      ...ENTITY_SORT_PARAM_KEY_LIST_MAP[entityNameKey]
    ]);
  }, [entityNameKey, query]);

  if (!isChoiceEntityToolListKey(entityNameKey)) return null;

  const entityTools = CHOICE_ENTITY_TOOL_LIST[entityNameKey];

  if (!entityTools) return null;

  const buttonDisabledStrategyMap = generateButtonDisabledStrategyMap({
    selectedCount,
    hasFilters,
    hasSort
  });

  return (
    <Toolbar
      aria-description='entity-tool-bar'
      variant='dense'
      sx={{
        '&>:nth-child(n)': {
          mr: '1.5%'
        },
        flexGrow: 2,
        justifyContent: 'flex-end'
      }}
      style={{ paddingLeft: '1%', paddingRight: '1%' }}
    >
      {entityTools &&
        Object.entries(entityTools).map((item) => {
          const [toolName, toolPopup] = item;
          if (!isEntityToolName(toolName)) return null;
          const key = `${entityNameKey}-${toolName}`;
          if (isEntityToolPopup(toolPopup)) {
            const checkedQuery =
              (popupCheckQueryToolName.includes(toolName) && clearedQuery) ||
              query;
            const { popup, title } = toolPopup;
            const url = buildQueryString(pathname, {
              ...checkedQuery,
              popup,
              returnPopup
            });
            return (
              <EntityToolPopupIconButton
                key={key}
                title={title}
                url={url}
                getIcon={ChoiceEntityToolIcon[toolName]}
                disabled={buttonDisabledStrategyMap[toolName]}
              />
            );
          } else if (isEntityToolModalCommandDialog(toolPopup)) {
            const { title, entityDialogsFieldsKey } = toolPopup.description;
            return (
              <ModalCommandDialogButtonWrapper
                kind='icon-button'
                key={key}
                baseButtonProps={{
                  title,
                  icon: ChoiceEntityToolIcon[toolName](),
                  disabled: buttonDisabledStrategyMap[toolName],
                  iconColor: 'inherit'
                }}
                maxWidth={toolPopup.description.maxWidth}
                fullWidth={toolPopup.description.fullWidth}
                NestedComponent={getNestedEntityModalDialogCommand({
                  Command: toolPopup.description,
                  componentName: key,
                  entityNameKey,
                  entityDialogsFieldsKey
                })}
              />
            );
          } else if (isEntityToolDirectCommand(toolPopup)) {
            const { Component, title } = toolPopup.description;
            return (
              <ModalCommandDirectButtonWrapper
                kind='icon-button'
                key={key}
                baseButtonProps={{
                  title,
                  icon: ChoiceEntityToolIcon[toolName](),
                  disabled: buttonDisabledStrategyMap[toolName],
                  iconColor: 'inherit'
                }}
                NestedComponent={getNestedDirectEntityCommand({
                  Component,
                  componentName: key,
                  entityNameKey,
                  entityPlacement
                })}
              />
            );
          }
        })}
    </Toolbar>
  );
};

export default EntityToolbar;
