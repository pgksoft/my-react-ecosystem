import React, { type FC } from 'react';
import type { TNestedModalCommandDialogWrapperProps } from '../model/modal-command-dialog-button-wrapper';
import { HeaderOfModalDialog } from '../ui/header-of-modal-dialog';
import { Box } from '@mui/system';
import type TUnknownRecord from '../../app-types/t-unknown-record';

const createNestedOrdinaryModalCommandComponent = <P extends TUnknownRecord>(
  headerTitle: string,
  InnerComponent: FC<P>,
  componentName: string,
  innerProps: P
): FC<TNestedModalCommandDialogWrapperProps> => {
  const Wrapper: FC<TNestedModalCommandDialogWrapperProps> = ({ onClose }) => {
    return (
      <>
        <HeaderOfModalDialog
          title={headerTitle}
          onClose={onClose}
          isConfirm={false}
        />
        <Box sx={{ padding: '0 8px 8px 8px' }}>
          <InnerComponent {...innerProps} />
        </Box>
      </>
    );
  };

  Wrapper.displayName = componentName;
  return Wrapper;
};

export default createNestedOrdinaryModalCommandComponent;
