import React from 'react';
import { Link } from 'react-router-dom';
import { Typography, Button, Grid, Paper, Box, Container } from '@mui/material';
import { DirectionsCar, Security, School } from '@mui/icons-material';

const Home = () => {
  return (
    <div>
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'white',
          py: 8,
          mb: 4,
          borderRadius: { xs: 0, sm: '0 0 16px 16px' },
          textAlign: 'center'
        }}
      >
        <Container>
          <Typography variant="h2" component="h1" gutterBottom>
            UniRide
          </Typography>
          <Typography variant="h5" component="h2" gutterBottom>
            Carpooling for SRMIST Students
          </Typography>
          <Typography variant="body1" paragraph sx={{ mb: 4 }}>
            Connect with fellow students for safe, affordable rides to and from campus.
          </Typography>
          <Button
            component={Link}
            to="/register"
            variant="contained"
            color="secondary"
            size="large"
            sx={{ mr: 2 }}
          >
            Sign Up
          </Button>
          <Button
            component={Link}
            to="/login"
            variant="outlined"
            color="inherit"
            size="large"
          >
            Login
          </Button>
        </Container>
      </Box>

      <Container>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Paper elevation={3} sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <School fontSize="large" color="primary" sx={{ mb: 2, fontSize: 60 }} />
              <Typography variant="h5" component="h3" gutterBottom>
                Exclusively for SRMIST
              </Typography>
              <Typography variant="body1" align="center">
                UniRide is exclusively for SRMIST students with verified college email addresses, ensuring a trusted community.
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={4}>
            <Paper elevation={3} sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <DirectionsCar fontSize="large" color="primary" sx={{ mb: 2, fontSize: 60 }} />
              <Typography variant="h5" component="h3" gutterBottom>
                Easy Ride Sharing
              </Typography>
              <Typography variant="body1" align="center">
                Post your ride details or find available rides. Connect with fellow students heading your way.
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={4}>
            <Paper elevation={3} sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Security fontSize="large" color="primary" sx={{ mb: 2, fontSize: 60 }} />
              <Typography variant="h5" component="h3" gutterBottom>
                Verified Riders
              </Typography>
              <Typography variant="body1" align="center">
                All drivers are verified with driving license, vehicle information, and Aadhar verification for maximum safety.
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        <Box sx={{ mt: 8, mb: 4, textAlign: 'center' }}>
          <Typography variant="h4" component="h2" gutterBottom>
            Ready to get started?
          </Typography>
          <Button
            component={Link}
            to="/register"
            variant="contained"
            color="primary"
            size="large"
          >
            Join UniRide Today
          </Button>
        </Box>
      </Container>
    </div>
  );
};

export default Home;