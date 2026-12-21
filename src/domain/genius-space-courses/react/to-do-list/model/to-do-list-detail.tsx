import React, { FC, useState } from 'react';
import { clsx } from 'clsx';
import { Avatar, Box } from '@mui/material';
import { useStylesDialog } from '../../../../../app-infrastructure/app-ui/style/style-dialog';
import ToDoListLogo from '../../../../../app-infrastructure/app-images/genius-space/to-do-list-logo.png';
import FlipIconButton from '../../../../../app-infrastructure/app-ui/flip-buttons/flip-icon-button';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import { COLORS } from '../../../../../app-infrastructure/app-const/colors';

const ToDoListDetail: FC = () => {
  const classes = useStylesDialog();

  const [checked, setChecked] = useState(false);

  return (
    <Box className={classes.rootList} sx={{ paddingTop: 2 }}>
      <Box className={clsx(classes.rootPopupDialog, classes.margin0)}>
        <Box
          className={classes.boxContainer}
          sx={{ height: '100%', paddingTop: 1.35 }}
        >
          <Avatar
            src={ToDoListLogo}
            variant='rounded'
            sx={{ width: 64, height: 64 }}
          />
          <FlipIconButton
            tooltipProps={{
              title: (checked && 'Admin panel') || 'Customer',
              enterDelay: 300,
              enterNextDelay: 1000,
              slotProps: {
                tooltip: {
                  sx: {
                    bgcolor: (checked && COLORS.purple) || COLORS.greenDeep,
                    fontWeight: 700
                  }
                }
              }
            }}
            checked={checked}
            onChange={(_, next) => {
              return setChecked(next);
            }}
            frontIcon={<AccountCircleIcon fontSize='large' />}
            backIcon={<AdminPanelSettingsIcon fontSize='large' />}
            aria-label={checked ? 'Checked' : 'Not checked'}
            sizePx={50}
            color={(checked && 'secondary') || 'success'}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default ToDoListDetail;
