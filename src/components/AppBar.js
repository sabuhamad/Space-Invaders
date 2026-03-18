import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import { useNavigate } from "react-router-dom";
import { ThemeProvider, createTheme } from '@mui/material/styles';
import HomeIcon from '@mui/icons-material/Home';
import { Experiment } from '@probat/react';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#1976d2',
    },
  },
});

// Control component (original)
function EnableColorOnDarkAppBarControl() {
  const navigate = useNavigate();

  return (
    <Stack spacing={2} sx={{ flexGrow: 1 }}>
      <ThemeProvider theme={darkTheme}>
        <AppBar position="static" color="primary" enableColorOnDark>
          <Box sx={{ flexGrow: 1 }}>
            <AppBar position="static">
              <Toolbar>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                  Space Invaders
                </Typography>
                <Button color="inherit" onClick = {() => {
                  navigate("/home");
                }}>HOME PAGE</Button>
              </Toolbar>
            </AppBar>
          </Box>
        </AppBar>
      </ThemeProvider>
    </Stack>
  );
}

// Variant component (V3)
function EnableColorOnDarkAppBarVariant() {
  const navigate = useNavigate();

  return (
    <Stack spacing={2} sx={{ flexGrow: 1 }}>
      <ThemeProvider theme={darkTheme}>
        <AppBar position="static" color="primary" enableColorOnDark>
          <Box sx={{ flexGrow: 1 }}>
            <AppBar position="static">
              <Toolbar>
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                  Space Invaders
                </Typography>
                <Button color="inherit" startIcon={<HomeIcon />} onClick = {() => {
                  navigate("/home");
                }}>HOME PAGE</Button>
              </Toolbar>
            </AppBar>
          </Box>
        </AppBar>
      </ThemeProvider>
    </Stack>
  );
}

// Wrapper component (maintains original export name)
export default function EnableColorOnDarkAppBar(props) {
  return (
    <Experiment
      id="exp_EnableColorOnDarkAppBar_20260318_7a9f2e1b"
      control={<EnableColorOnDarkAppBarControl {...props} />}
      variants={{ V3: <EnableColorOnDarkAppBarVariant {...props} /> }}
    />
  );
}
