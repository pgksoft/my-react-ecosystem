import React, { type FC } from 'react';
import type { TEntityCommandModalDialogWrapperProps } from '../entity-command-modal-dialog-wrapper';
import type { TNestedModalCommandDialogWrapperProps } from '../../../modal-commands/model/modal-command-dialog-button-wrapper';
import EntityCommandModalDialogWrapper from '../entity-command-modal-dialog-wrapper';

type TNestedModalEntityCommandOptions = Omit<
  TEntityCommandModalDialogWrapperProps,
  'onClose'
> & { componentName: string };

const getNestedEntityModalDialogCommand = (
  options: TNestedModalEntityCommandOptions
): FC<TNestedModalCommandDialogWrapperProps> => {
  const { Command, entityNameKey, entityDialogsFieldsKey, componentName } =
    options;
  const NestedModalEntityCommand: FC<TNestedModalCommandDialogWrapperProps> = ({
    onClose
  }) => {
    return (
      <EntityCommandModalDialogWrapper
        onClose={onClose}
        Command={Command}
        entityNameKey={entityNameKey}
        entityDialogsFieldsKey={entityDialogsFieldsKey}
      />
    );
  };
  NestedModalEntityCommand.displayName = componentName;
  return NestedModalEntityCommand;
};

export default getNestedEntityModalDialogCommand;
