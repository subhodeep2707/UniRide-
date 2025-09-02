import React, { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import { createRide } from '../../redux/actions/rideActions';
import { getVehicles } from '../../redux/actions/profileActions';
import {
  Typography,
  Grid,
  Paper,
  Box,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  InputAdornment,
  CircularProgress,
  FormHelperText
} from '@mui/material';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider, DateTimePicker } from '@mui/x-date-pickers';
import { ArrowBack } from '@mui/icons-material';

const CreateRide = ({ createRide, getVehicles, profile: { vehicles, loading } }) => {
  const [formData, setFormData] = useState({
    source: '',
    sourceDetails: '',
    destination: '',
    destinationDetails: '',
    departureTime: new Date(Date.now() + 3600000), // Default to 1 hour from now
    totalSeats: 3,
    fare: '',
    description: '',
    vehicle: ''
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    getVehicles();
  }, [getVehicles]);

  const {
    source,
    sourceDetails,
    destination,
    destinationDetails,
    departureTime,
    totalSeats,
    fare,
    description,
    vehicle
  } = formData;

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear error when field is edited
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const handleDateChange = (newValue) => {
    setFormData({ ...formData, departureTime: newValue });
    // Clear error when date is changed
    if (errors.departureTime) {
      setErrors({ ...errors, departureTime: null });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!source) newErrors.source = 'Source location is required';
    if (!destination) newErrors.destination = 'Destination is required';
    if (!departureTime) newErrors.departureTime = 'Departure time is required';
    if (departureTime && departureTime < new Date()) {
      newErrors.departureTime = 'Departure time must be in the future';
    }
    if (!totalSeats) newErrors.totalSeats = 'Number of seats is required';
    if (totalSeats < 1 || totalSeats > 10) {
      newErrors.totalSeats = 'Seats must be between 1 and 10';
    }
    if (!fare) newErrors.fare = 'Fare is required';
    if (fare && isNaN(fare)) newErrors.fare = 'Fare must be a number';
    if (!vehicle) newErrors.vehicle = 'Vehicle is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      createRide(formData, navigate);
    }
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
      <Box sx={{ mb: 4 }}>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate('/rides')}
          sx={{ mb: 2 }}
        >
          Back to Rides
        </Button>
        
        <Typography variant="h4" gutterBottom>
          Offer a Ride
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Share your journey and help fellow students reach their destination
        </Typography>
      </Box>

      {vehicles && vehicles.length === 0 ? (
        <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6" gutterBottom>
            No Verified Vehicles
          </Typography>
          <Typography variant="body1" paragraph>
            You need to add and verify a vehicle before you can offer rides.
          </Typography>
          <Button
            variant="contained"
            color="primary"
            onClick={() => navigate('/profile')}
          >
            Add Vehicle in Profile
          </Button>
        </Paper>
      ) : (
        <Paper elevation={3} sx={{ p: 3 }}>
          <Box component="form" onSubmit={onSubmit}>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  required
                  fullWidth
                  label="Pickup Location"
                  name="source"
                  value={source}
                  onChange={onChange}
                  error={!!errors.source}
                  helperText={errors.source || 'Enter the pickup location'}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Pickup Details (Optional)"
                  name="sourceDetails"
                  value={sourceDetails}
                  onChange={onChange}
                  helperText="Specific pickup point, landmark, etc."
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  required
                  fullWidth
                  label="Destination"
                  name="destination"
                  value={destination}
                  onChange={onChange}
                  error={!!errors.destination}
                  helperText={errors.destination || 'Enter the destination'}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Destination Details (Optional)"
                  name="destinationDetails"
                  value={destinationDetails}
                  onChange={onChange}
                  helperText="Specific drop-off point, landmark, etc."
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <LocalizationProvider dateAdapter={AdapterDateFns}>
                  <DateTimePicker
                    label="Departure Time *"
                    value={departureTime}
                    onChange={handleDateChange}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        fullWidth
                        required
                        error={!!errors.departureTime}
                        helperText={errors.departureTime || 'When are you leaving?'}
                      />
                    )}
                    minDateTime={new Date()}
                  />
                </LocalizationProvider>
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth required error={!!errors.vehicle}>
                  <InputLabel>Vehicle</InputLabel>
                  <Select
                    name="vehicle"
                    value={vehicle}
                    onChange={onChange}
                    label="Vehicle"
                  >
                    {vehicles && vehicles.map((v) => (
                      <MenuItem key={v._id} value={v._id}>
                        {v.model} ({v.licensePlate})
                      </MenuItem>
                    ))}
                  </Select>
                  <FormHelperText>
                    {errors.vehicle || 'Select the vehicle you will be driving'}
                  </FormHelperText>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  required
                  fullWidth
                  label="Available Seats"
                  name="totalSeats"
                  type="number"
                  value={totalSeats}
                  onChange={onChange}
                  inputProps={{ min: 1, max: 10 }}
                  error={!!errors.totalSeats}
                  helperText={errors.totalSeats || 'How many passengers can you take?'}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  required
                  fullWidth
                  label="Fare per Person"
                  name="fare"
                  value={fare}
                  onChange={onChange}
                  InputProps={{
                    startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                  }}
                  error={!!errors.fare}
                  helperText={errors.fare || 'How much will you charge per person?'}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Additional Information (Optional)"
                  name="description"
                  value={description}
                  onChange={onChange}
                  multiline
                  rows={4}
                  helperText="Any other details passengers should know"
                />
              </Grid>
              <Grid item xs={12}>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                  <Button
                    variant="outlined"
                    color="secondary"
                    onClick={() => navigate('/rides')}
                    sx={{ mr: 1 }}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" variant="contained" color="primary">
                    Offer Ride
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </Paper>
      )}
    </>
  );
};

CreateRide.propTypes = {
  createRide: PropTypes.func.isRequired,
  getVehicles: PropTypes.func.isRequired,
  profile: PropTypes.object.isRequired
};

const mapStateToProps = (state) => ({
  profile: state.profile
});

export default connect(mapStateToProps, { createRide, getVehicles })(CreateRide);