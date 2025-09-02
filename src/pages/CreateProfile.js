import React, { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import { createProfile, getCurrentProfile } from '../redux/actions/profileActions';
import {
  Typography,
  Grid,
  Paper,
  Box,
  Button,
  TextField,
  CircularProgress
} from '@mui/material';

const CreateProfile = ({
  createProfile,
  getCurrentProfile,
  profile: { profile, loading }
}) => {
  const [formData, setFormData] = useState({
    phone: '',
    college: '',
    department: '',
    year: '',
    bio: ''
  });

  const navigate = useNavigate();

  useEffect(() => {
    // If we're editing, get current profile
    getCurrentProfile();
  }, [getCurrentProfile]);

  useEffect(() => {
    // If profile exists, populate the form data
    if (profile && !loading) {
      setFormData({
        phone: profile.phone || '',
        college: profile.college || '',
        department: profile.department || '',
        year: profile.year || '',
        bio: profile.bio || ''
      });
    }
  }, [profile, loading]);

  const { phone, college, department, year, bio } = formData;

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    createProfile(formData, navigate);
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
        <Typography variant="h4" gutterBottom>
          {profile ? 'Edit Profile' : 'Create Profile'}
        </Typography>
        <Typography variant="body1" color="textSecondary">
          {profile
            ? 'Update your profile information'
            : 'Let\'s set up your profile to get started with UniRide'}
        </Typography>
      </Box>

      <Paper elevation={3} sx={{ p: 3 }}>
        <Box component="form" onSubmit={onSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="Phone Number"
                name="phone"
                value={phone}
                onChange={onChange}
                helperText="Please enter a valid phone number"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="College"
                name="college"
                value={college}
                onChange={onChange}
                helperText="Your college within SRMIST"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Department"
                name="department"
                value={department}
                onChange={onChange}
                helperText="Your academic department"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Year"
                name="year"
                value={year}
                onChange={onChange}
                helperText="Your current year of study"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Bio"
                name="bio"
                value={bio}
                onChange={onChange}
                multiline
                rows={4}
                helperText="Tell us a little about yourself"
              />
            </Grid>
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                <Button
                  variant="outlined"
                  color="secondary"
                  onClick={() => navigate('/dashboard')}
                  sx={{ mr: 1 }}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="contained" color="primary">
                  {profile ? 'Update Profile' : 'Create Profile'}
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </>
  );
};

CreateProfile.propTypes = {
  createProfile: PropTypes.func.isRequired,
  getCurrentProfile: PropTypes.func.isRequired,
  profile: PropTypes.object.isRequired
};

const mapStateToProps = (state) => ({
  profile: state.profile
});

export default connect(mapStateToProps, { createProfile, getCurrentProfile })(CreateProfile);