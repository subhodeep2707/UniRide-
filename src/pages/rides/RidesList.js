import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { getRides } from '../../redux/actions/rideActions';
import {
  Typography,
  Grid,
  Paper,
  Box,
  Button,
  Card,
  CardContent,
  CardActions,
  Chip,
  TextField,
  InputAdornment,
  CircularProgress,
  Divider,
  Avatar
} from '@mui/material';
import {
  Search,
  DirectionsCar,
  AccessTime,
  LocationOn,
  Person,
  ArrowForward
} from '@mui/icons-material';

const RidesList = ({ getRides, ride: { rides, loading }, auth: { user } }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredRides, setFilteredRides] = useState([]);

  useEffect(() => {
    getRides();
  }, [getRides]);

  useEffect(() => {
    if (rides) {
      setFilteredRides(rides);
    }
  }, [rides]);

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);

    if (term.trim() === '') {
      setFilteredRides(rides);
    } else {
      const filtered = rides.filter(
        (ride) =>
          ride.source.toLowerCase().includes(term) ||
          ride.destination.toLowerCase().includes(term) ||
          ride.driver?.name?.toLowerCase().includes(term)
      );
      setFilteredRides(filtered);
    }
  };

  const formatDate = (dateString) => {
    const options = { 
      weekday: 'short',
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <Typography variant="h4" gutterBottom>
            Available Rides
          </Typography>
          <Typography variant="body1" color="textSecondary">
            Find and request rides offered by verified drivers
          </Typography>
        </div>
        <Button
          variant="contained"
          color="primary"
          component={Link}
          to="/create-ride"
          startIcon={<DirectionsCar />}
        >
          Offer a Ride
        </Button>
      </Box>

      <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
        <TextField
          fullWidth
          placeholder="Search by location or driver name"
          value={searchTerm}
          onChange={handleSearch}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
        />
      </Paper>

      {filteredRides.length === 0 ? (
        <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6" color="textSecondary" gutterBottom>
            No rides found
          </Typography>
          <Typography variant="body1" paragraph>
            There are no rides available matching your search criteria.
          </Typography>
          <Button
            variant="contained"
            color="primary"
            component={Link}
            to="/create-ride"
          >
            Offer a Ride
          </Button>
        </Paper>
      ) : (
        <Grid container spacing={3}>
          {filteredRides.map((ride) => (
            <Grid item xs={12} md={6} lg={4} key={ride._id}>
              <Card elevation={3}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Avatar src={ride.driver?.avatar} sx={{ mr: 1 }}>
                        <Person />
                      </Avatar>
                      <Typography variant="subtitle1">
                        {ride.driver?.name || 'Unknown Driver'}
                      </Typography>
                    </Box>
                    <Chip
                      label={ride.status}
                      color={
                        ride.status === 'active' ? 'success' :
                        ride.status === 'completed' ? 'default' : 'primary'
                      }
                      size="small"
                    />
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <LocationOn color="primary" sx={{ mr: 1 }} />
                    <Typography variant="body1">{ride.source}</Typography>
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'center', my: 1 }}>
                    <ArrowForward />
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <LocationOn color="secondary" sx={{ mr: 1 }} />
                    <Typography variant="body1">{ride.destination}</Typography>
                  </Box>

                  <Divider sx={{ my: 1 }} />

                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <AccessTime fontSize="small" sx={{ mr: 1 }} />
                    <Typography variant="body2">
                      {formatDate(ride.departureTime)}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="body2">
                      {ride.availableSeats} seats available
                    </Typography>
                    <Typography variant="body2" fontWeight="bold">
                      ₹{ride.fare}
                    </Typography>
                  </Box>
                </CardContent>
                <CardActions>
                  <Button
                    size="small"
                    component={Link}
                    to={`/rides/${ride._id}`}
                    sx={{ mr: 1 }}
                  >
                    View Details
                  </Button>
                  {ride.status === 'active' && ride.driver._id !== user?._id && (
                    <Button
                      size="small"
                      variant="contained"
                      color="primary"
                      component={Link}
                      to={`/rides/${ride._id}`}
                    >
                      Request Seat
                    </Button>
                  )}
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </>
  );
};

RidesList.propTypes = {
  getRides: PropTypes.func.isRequired,
  ride: PropTypes.object.isRequired,
  auth: PropTypes.object.isRequired
};

const mapStateToProps = (state) => ({
  ride: state.ride,
  auth: state.auth
});

export default connect(mapStateToProps, { getRides })(RidesList);