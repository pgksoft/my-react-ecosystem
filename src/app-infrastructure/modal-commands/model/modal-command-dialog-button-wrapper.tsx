import React, { useCallback, useState, type FC } from 'react';
import { Dialog, type Breakpoint } from '@mui/material';
import { TransitionSlideUp } from '../../app-ui/transition-slide-up/transition-slide-up';
import { COLORS } from '../../app-const/colors';
import type { TBaseCommandButtonProps } from './create-command-button';
import createCommandButton from './create-command-button';

export type TNestedModalCommandDialogWrapperProps = {
  onClose: () => void;
};

type TBaseModalCommandDialogButtonWrapperProps = {
  fullWidth?: boolean;
  maxWidth?: false | Breakpoint;
  NestedComponent: React.FC<TNestedModalCommandDialogWrapperProps>;
};

export type TModalCommandDialogButtonWrapperProps =
  TBaseModalCommandDialogButtonWrapperProps & TBaseCommandButtonProps;

export const ModalCommandDialogButtonWrapper: FC<
  TModalCommandDialogButtonWrapperProps
> = (props) => {
  const { NestedComponent, fullWidth = true, maxWidth = 'md', ...rest } = props;

  const [open, setOpen] = useState(false);

  const handleOpen = useCallback(() => {
    setOpen(true);
  }, []);

  const dialogHandleClose = useCallback(
    (event: object, reason: 'backdropClick' | 'escapeKeyDown') => {
      if (reason !== 'backdropClick') {
        setOpen(false);
      }
    },
    []
  );

  const handleClose = useCallback(() => {
    setOpen(false);
  }, []);

  const commandButton = createCommandButton({
    baseCommandButtonProps: rest,
    onClick: handleOpen
  });

  return (
    <>
      {commandButton}
      <Dialog
        hideBackdrop
        fullWidth={fullWidth}
        maxWidth={maxWidth}
        open={open}
        onClose={dialogHandleClose}
        scroll='paper'
        slots={{
          transition: TransitionSlideUp
        }}
        slotProps={{
          paper: { sx: { border: `2px solid ${COLORS.gray}` } }
        }}
      >
        {open && <NestedComponent onClose={handleClose} />}
      </Dialog>
    </>
  );
};
