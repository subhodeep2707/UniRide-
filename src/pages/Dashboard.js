import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { getCurrentProfile } from '../redux/actions/profileActions';
import { getRides } from '../redux/actions/rideActions';
import { getPosts } from '../redux/actions/communityActions';
import {
  Typography,
  Grid,
  Paper,
  Box,
  Button,
  Card,
  CardContent,
  CardActions,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Chip,
  CircularProgress
} from '@mui/material';
import {
  DirectionsCar,
  Person,
  Forum,
  AccessTime,
  LocationOn
} from '@mui/icons-material';

const Dashboard = ({
  getCurrentProfile,
  getRides,
  getPosts,
  auth: { user },
  profile: { profile, loading: profileLoading },
  ride: { rides, loading: ridesLoading },
  community: { posts, loading: postsLoading }
}) => {
  useEffect(() => {
    getCurrentProfile();
    getRides();
    getPosts();
  }, [getCurrentProfile, getRides, getPosts]);

  if (profileLoading || ridesLoading || postsLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  const upcomingRides = rides?.filter(ride => 
    new Date(ride.departureTime) > new Date() && 
    (ride.driver === user?._id || ride.passengers.some(p => p.user === user?._id))
  ).slice(0, 3);

  const recentPosts = posts?.slice(0, 3);

  return (
    <>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Welcome, {user?.name}
        </Typography>
        <Typography variant="body1" color="textSecondary">
          {profile ? 'Manage your rides and community activities' : 'Complete your profile to get started'}
        </Typography>
      </Box>

      {!profile ? (
        <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
          <Typography variant="h6" gutterBottom>
            You haven't set up your profile yet
          </Typography>
          <Typography variant="body1" paragraph>
            Create your profile to start using UniRide's features. Add your contact information and verify your account as a rider.
          </Typography>
          <Button
            variant="contained"
            color="primary"
            component={Link}
            to="/create-profile"
          >
            Create Profile
          </Button>
        </Paper>
      ) : (
        <Grid container spacing={4}>
          {/* Profile Summary */}
          <Grid item xs={12} md={4}>
            <Paper elevation={3} sx={{ height: '100%' }}>
              <Box sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Person color="primary" sx={{ mr: 1 }} />
                  <Typography variant="h6">Profile Summary</Typography>
                </Box>
                <Divider sx={{ mb: 2 }} />
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" color="textSecondary" gutterBottom>
                    Rider Status
                  </Typography>
                  <Chip 
                    label={profile.isRider ? 'Verified Rider' : 'Not Verified'} 
                    color={profile.isRider ? 'success' : 'default'}
                    size="small"
                  />
                </Box>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" color="textSecondary" gutterBottom>
                    Phone
                  </Typography>
                  <Typography variant="body1">
                    {profile.phone || 'Not provided'}
                  </Typography>
                </Box>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" color="textSecondary" gutterBottom>
                    College
                  </Typography>
                  <Typography variant="body1">
                    {profile.college || 'Not provided'}
                  </Typography>
                </Box>
                <Button
                  variant="outlined"
                  size="small"
                  component={Link}
                  to="/profile"
                  fullWidth
                >
                  View Full Profile
                </Button>
              </Box>
            </Paper>
          </Grid>

          {/* Upcoming Rides */}
          <Grid item xs={12} md={4}>
            <Paper elevation={3} sx={{ height: '100%' }}>
              <Box sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <DirectionsCar color="primary" sx={{ mr: 1 }} />
                  <Typography variant="h6">Upcoming Rides</Typography>
                </Box>
                <Divider sx={{ mb: 2 }} />
                {upcomingRides && upcomingRides.length > 0 ? (
                  <List sx={{ p: 0 }}>
                    {upcomingRides.map(ride => (
                      <ListItem key={ride._id} sx={{ px: 0, py: 1 }}>
                        <ListItemAvatar>
                          <Avatar>
                            <DirectionsCar />
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={`${ride.source} to ${ride.destination}`}
                          secondary={
                            <>
                              <Box component="span" sx={{ display: 'flex', alignItems: 'center', mt: 0.5 }}>
                                <AccessTime fontSize="small" sx={{ mr: 0.5, fontSize: '0.875rem' }} />
                                {new Date(ride.departureTime).toLocaleString()}
                              </Box>
                            </>
                          }
                        />
                      </ListItem>
                    ))}
                  </List>
                ) : (
                  <Typography variant="body2" color="textSecondary">
                    No upcoming rides found.
                  </Typography>
                )}
                <Button
                  variant="outlined"
                  size="small"
                  component={Link}
                  to="/rides"
                  fullWidth
                  sx={{ mt: 2 }}
                >
                  View All Rides
                </Button>
              </Box>
            </Paper>
          </Grid>

          {/* Recent Community Posts */}
          <Grid item xs={12} md={4}>
            <Paper elevation={3} sx={{ height: '100%' }}>
              <Box sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Forum color="primary" sx={{ mr: 1 }} />
                  <Typography variant="h6">Community Posts</Typography>
                </Box>
                <Divider sx={{ mb: 2 }} />
                {recentPosts && recentPosts.length > 0 ? (
                  <List sx={{ p: 0 }}>
                    {recentPosts.map(post => (
                      <ListItem key={post._id} sx={{ px: 0, py: 1 }}>
                        <ListItemAvatar>
                          <Avatar src={post.user?.avatar}>
                            <Person />
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={post.title}
                          secondary={
                            <>
                              <Box component="span" sx={{ display: 'flex', alignItems: 'center', mt: 0.5 }}>
                                <LocationOn fontSize="small" sx={{ mr: 0.5, fontSize: '0.875rem' }} />
                                {post.location}
                              </Box>
                            </>
                          }
                        />
                      </ListItem>
                    ))}
                  </List>
                ) : (
                  <Typography variant="body2" color="textSecondary">
                    No community posts found.
                  </Typography>
                )}
                <Button
                  variant="outlined"
                  size="small"
                  component={Link}
                  to="/community"
                  fullWidth
                  sx={{ mt: 2 }}
                >
                  View Community
                </Button>
              </Box>
            </Paper>
          </Grid>

          {/* Quick Actions */}
          <Grid item xs={12}>
            <Paper elevation={3} sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Quick Actions
              </Typography>
              <Grid container spacing={2} sx={{ mt: 1 }}>
                <Grid item xs={12} sm={6} md={3}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6" gutterBottom>
                        Offer a Ride
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        Share your journey with fellow students
                      </Typography>
                    </CardContent>
                    <CardActions>
                      <Button 
                        size="small" 
                        component={Link} 
                        to="/create-ride"
                        disabled={!profile?.isRider}
                      >
                        Create Ride
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6" gutterBottom>
                        Find a Ride
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        Search for available rides
                      </Typography>
                    </CardContent>
                    <CardActions>
                      <Button size="small" component={Link} to="/rides">
                        Browse Rides
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6" gutterBottom>
                        Community
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        Connect for cab sharing and more
                      </Typography>
                    </CardContent>
                    <CardActions>
                      <Button size="small" component={Link} to="/create-post">
                        New Post
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6" gutterBottom>
                        Verify as Rider
                      </Typography>
                      <Typography variant="body2" color="textSecondary">
                        Upload documents to become a verified rider
                      </Typography>
                    </CardContent>
                    <CardActions>
                      <Button 
                        size="small" 
                        component={Link} 
                        to="/profile"
                        disabled={profile?.isRider}
                      >
                        Verify Now
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              </Grid>
            </Paper>
          </Grid>
        </Grid>
      )}
    </>
  );
};

Dashboard.propTypes = {
  getCurrentProfile: PropTypes.func.isRequired,
  getRides: PropTypes.func.isRequired,
  getPosts: PropTypes.func.isRequired,
  auth: PropTypes.object.isRequired,
  profile: PropTypes.object.isRequired,
  ride: PropTypes.object.isRequired,
  community: PropTypes.object.isRequired
};

const mapStateToProps = (state) => ({
  auth: state.auth,
  profile: state.profile,
  ride: state.ride,
  community: state.community
});

export default connect(mapStateToProps, { getCurrentProfile, getRides, getPosts })(Dashboard);