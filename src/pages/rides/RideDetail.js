import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { useParams, Link } from 'react-router-dom';
import { getRide, requestRide, cancelRideRequest } from '../../redux/actions/rideActions';
import {
  Typography,
  Grid,
  Paper,
  Box,
  Button,
  Divider,
  Avatar,
  Chip,
  CircularProgress,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  TextField
} from '@mui/material';
import {
  DirectionsCar,
  AccessTime,
  LocationOn,
  Person,
  EventSeat,
  Payment,
  Comment,
  ArrowBack
} from '@mui/icons-material';

const RideDetail = ({
  getRide,
  requestRide,
  cancelRideRequest,
  ride: { ride, loading },
  auth: { user }
}) => {
  const { id } = useParams();
  const [requestDialogOpen, setRequestDialogOpen] = useState(false);
  const [requestMessage, setRequestMessage] = useState('');
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);

  useEffect(() => {
    getRide(id);
  }, [getRide, id]);

  const handleRequestSubmit = () => {
    requestRide(id, { message: requestMessage });
    setRequestDialogOpen(false);
    setRequestMessage('');
  };

  const handleCancelRequest = () => {
    cancelRideRequest(id);
    setCancelDialogOpen(false);
  };

  const formatDate = (dateString) => {
    const options = { 
      weekday: 'long',
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Check if user has already requested this ride
  const hasRequested = ride?.requests?.some(
    (request) => request.user._id === user?._id
  );

  // Get user's request status if they've requested
  const userRequest = ride?.requests?.find(
    (request) => request.user._id === user?._id
  );

  if (loading || !ride) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  const isDriver = ride.driver._id === user?._id;

  return (
    <>
      <Box sx={{ mb: 4 }}>
        <Button
          component={Link}
          to="/rides"
          startIcon={<ArrowBack />}
          sx={{ mb: 2 }}
        >
          Back to Rides
        </Button>
        
        <Typography variant="h4" gutterBottom>
          Ride Details
        </Typography>
      </Box>

      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <DirectionsCar fontSize="large" color="primary" sx={{ mr: 2 }} />
                <div>
                  <Typography variant="h5">
                    {ride.source} to {ride.destination}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    <AccessTime fontSize="small" sx={{ mr: 0.5, verticalAlign: 'middle' }} />
                    {formatDate(ride.departureTime)}
                  </Typography>
                </div>
              </Box>
              <Chip
                label={ride.status}
                color={
                  ride.status === 'active' ? 'success' :
                  ride.status === 'completed' ? 'default' : 'primary'
                }
              />
            </Box>

            <Divider sx={{ my: 2 }} />

            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" color="textSecondary">
                    Pickup Location
                  </Typography>
                  <Typography variant="body1">
                    <LocationOn fontSize="small" sx={{ mr: 0.5, verticalAlign: 'middle', color: 'primary.main' }} />
                    {ride.source}
                  </Typography>
                  {ride.sourceDetails && (
                    <Typography variant="body2" color="textSecondary">
                      {ride.sourceDetails}
                    </Typography>
                  )}
                </Box>
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" color="textSecondary">
                    Destination
                  </Typography>
                  <Typography variant="body1">
                    <LocationOn fontSize="small" sx={{ mr: 0.5, verticalAlign: 'middle', color: 'secondary.main' }} />
                    {ride.destination}
                  </Typography>
                  {ride.destinationDetails && (
                    <Typography variant="body2" color="textSecondary">
                      {ride.destinationDetails}
                    </Typography>
                  )}
                </Box>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" color="textSecondary">
                    Available Seats
                  </Typography>
                  <Typography variant="body1">
                    <EventSeat fontSize="small" sx={{ mr: 0.5, verticalAlign: 'middle' }} />
                    {ride.availableSeats} out of {ride.totalSeats}
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle2" color="textSecondary">
                    Fare per Person
                  </Typography>
                  <Typography variant="body1">
                    <Payment fontSize="small" sx={{ mr: 0.5, verticalAlign: 'middle' }} />
                    ₹{ride.fare}
                  </Typography>
                </Box>
              </Grid>
            </Grid>

            {ride.description && (
              <>
                <Divider sx={{ my: 2 }} />
                <Box>
                  <Typography variant="subtitle2" color="textSecondary" gutterBottom>
                    Additional Information
                  </Typography>
                  <Typography variant="body1">
                    {ride.description}
                  </Typography>
                </Box>
              </>
            )}

            {!isDriver && ride.status === 'active' && (
              <>
                <Divider sx={{ my: 2 }} />
                <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                  {!hasRequested ? (
                    <Button
                      variant="contained"
                      color="primary"
                      disabled={ride.availableSeats < 1}
                      onClick={() => setRequestDialogOpen(true)}
                    >
                      Request Seat
                    </Button>
                  ) : (
                    <>
                      <Chip 
                        label={userRequest?.status} 
                        color={
                          userRequest?.status === 'approved' ? 'success' :
                          userRequest?.status === 'pending' ? 'warning' : 'error'
                        }
                        sx={{ mr: 2 }}
                      />
                      {userRequest?.status === 'pending' && (
                        <Button
                          variant="outlined"
                          color="error"
                          onClick={() => setCancelDialogOpen(true)}
                        >
                          Cancel Request
                        </Button>
                      )}
                    </>
                  )}
                </Box>
              </>
            )}
          </Paper>

          {ride.vehicle && (
            <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
              <Typography variant="h6" gutterBottom>
                Vehicle Information
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Typography variant="subtitle2" color="textSecondary">
                    Vehicle Model
                  </Typography>
                  <Typography variant="body1">
                    {ride.vehicle.model}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="subtitle2" color="textSecondary">
                    Vehicle Color
                  </Typography>
                  <Typography variant="body1">
                    {ride.vehicle.color}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="subtitle2" color="textSecondary">
                    License Plate
                  </Typography>
                  <Typography variant="body1">
                    {ride.vehicle.licensePlate}
                  </Typography>
                </Grid>
              </Grid>
            </Paper>
          )}
        </Grid>

        <Grid item xs={12} md={4}>
          <Card elevation={3} sx={{ mb: 4 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Driver Information
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar
                  src={ride.driver.avatar}
                  sx={{ width: 64, height: 64, mr: 2 }}
                >
                  <Person />
                </Avatar>
                <div>
                  <Typography variant="subtitle1">
                    {ride.driver.name}
                  </Typography>
                  {ride.driver.isVerifiedRider && (
                    <Chip
                      label="Verified Rider"
                      color="success"
                      size="small"
                    />
                  )}
                </div>
              </Box>
              
              <Button
                variant="outlined"
                fullWidth
                component={Link}
                to={`/profile/${ride.driver._id}`}
              >
                View Profile
              </Button>
            </CardContent>
          </Card>

          {isDriver && ride.requests && ride.requests.length > 0 && (
            <Paper elevation={3} sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Ride Requests
              </Typography>
              {ride.requests.map((request) => (
                <Box key={request._id} sx={{ mb: 2, pb: 2, borderBottom: '1px solid #eee' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Avatar
                      src={request.user.avatar}
                      sx={{ width: 40, height: 40, mr: 1 }}
                    >
                      <Person />
                    </Avatar>
                    <div>
                      <Typography variant="subtitle2">
                        {request.user.name}
                      </Typography>
                      <Chip
                        label={request.status}
                        color={
                          request.status === 'approved' ? 'success' :
                          request.status === 'pending' ? 'warning' : 'error'
                        }
                        size="small"
                      />
                    </div>
                  </Box>
                  
                  {request.message && (
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 1 }}>
                      <Comment fontSize="small" sx={{ mr: 1, mt: 0.5 }} />
                      <Typography variant="body2">
                        {request.message}
                      </Typography>
                    </Box>
                  )}
                  
                  {request.status === 'pending' && (
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <Button
                        size="small"
                        variant="outlined"
                        color="error"
                        sx={{ mr: 1 }}
                      >
                        Decline
                      </Button>
                      <Button
                        size="small"
                        variant="contained"
                        color="primary"
                      >
                        Approve
                      </Button>
                    </Box>
                  )}
                </Box>
              ))}
            </Paper>
          )}
        </Grid>
      </Grid>

      {/* Request Seat Dialog */}
      <Dialog open={requestDialogOpen} onClose={() => setRequestDialogOpen(false)}>
        <DialogTitle>Request a Seat</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Send a message to the driver with your request. The driver will review your request and approve or decline it.
          </DialogContentText>
          <TextField
            autoFocus
            margin="dense"
            label="Message (Optional)"
            fullWidth
            multiline
            rows={3}
            value={requestMessage}
            onChange={(e) => setRequestMessage(e.target.value)}
            placeholder="Introduce yourself and provide any relevant information"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRequestDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleRequestSubmit} variant="contained" color="primary">
            Send Request
          </Button>
        </DialogActions>
      </Dialog>

      {/* Cancel Request Dialog */}
      <Dialog open={cancelDialogOpen} onClose={() => setCancelDialogOpen(false)}>
        <DialogTitle>Cancel Request</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to cancel your ride request? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCancelDialogOpen(false)}>No, Keep Request</Button>
          <Button onClick={handleCancelRequest} variant="contained" color="error">
            Yes, Cancel Request
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

RideDetail.propTypes = {
  getRide: PropTypes.func.isRequired,
  requestRide: PropTypes.func.isRequired,
  cancelRideRequest: PropTypes.func.isRequired,
  ride: PropTypes.object.isRequired,
  auth: PropTypes.object.isRequired
};

const mapStateToProps = (state) => ({
  ride: state.ride,
  auth: state.auth
});

export default connect(mapStateToProps, { getRide, requestRide, cancelRideRequest })(RideDetail);