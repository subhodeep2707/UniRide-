import React, { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { getCurrentProfile, createProfile, uploadDrivingLicense, uploadAadhar, uploadVehicleInfo } from '../redux/actions/profileActions';
import {
  Typography,
  Grid,
  Paper,
  Box,
  Button,
  TextField,
  Divider,
  CircularProgress,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Card,
  CardContent,
  CardActions,
  Alert,
  FormControlLabel,
  Switch
} from '@mui/material';
import { Person, VerifiedUser, DriveEta, Badge } from '@mui/icons-material';

const Profile = ({
  getCurrentProfile,
  createProfile,
  uploadDrivingLicense,
  uploadAadhar,
  uploadVehicleInfo,
  auth: { user },
  profile: { profile, loading }
}) => {
  const [formData, setFormData] = useState({
    phone: '',
    college: '',
    department: '',
    year: '',
    bio: ''
  });

  const [isEditing, setIsEditing] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [files, setFiles] = useState({
    drivingLicense: null,
    aadhar: null,
    vehicleInfo: null
  });

  useEffect(() => {
    getCurrentProfile();
  }, [getCurrentProfile]);

  useEffect(() => {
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
    createProfile(formData);
    setIsEditing(false);
  };

  const handleFileChange = (e, type) => {
    setFiles({ ...files, [type]: e.target.files[0] });
  };

  const handleFileUpload = (type) => {
    const file = files[type];
    if (!file) return;

    const formData = new FormData();
    formData.append('document', file);

    switch (type) {
      case 'drivingLicense':
        uploadDrivingLicense(formData);
        break;
      case 'aadhar':
        uploadAadhar(formData);
        break;
      case 'vehicleInfo':
        uploadVehicleInfo(formData);
        break;
      default:
        break;
    }

    // Move to next step after upload
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const verificationSteps = [
    {
      label: 'Driving License',
      description: 'Upload your driving license for verification',
      type: 'drivingLicense',
      icon: <DriveEta />,
      completed: profile?.documents?.drivingLicense
    },
    {
      label: 'Aadhar Card',
      description: 'Upload your Aadhar card for identity verification',
      type: 'aadhar',
      icon: <Badge />,
      completed: profile?.documents?.aadhar
    },
    {
      label: 'Vehicle Information',
      description: 'Upload your vehicle registration certificate',
      type: 'vehicleInfo',
      icon: <DriveEta />,
      completed: profile?.documents?.vehicleInfo
    }
  ];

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
          Profile
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Manage your personal information and rider verification
        </Typography>
      </Box>

      <Grid container spacing={4}>
        {/* Basic Profile Information */}
        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Person color="primary" sx={{ mr: 1 }} />
              <Typography variant="h6">Personal Information</Typography>
              {!isEditing && (
                <Button
                  variant="outlined"
                  size="small"
                  sx={{ ml: 'auto' }}
                  onClick={() => setIsEditing(true)}
                >
                  Edit
                </Button>
              )}
            </Box>
            <Divider sx={{ mb: 3 }} />

            {isEditing ? (
              <Box component="form" onSubmit={onSubmit}>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Phone Number"
                      name="phone"
                      value={phone}
                      onChange={onChange}
                      variant="outlined"
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="College"
                      name="college"
                      value={college}
                      onChange={onChange}
                      variant="outlined"
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Department"
                      name="department"
                      value={department}
                      onChange={onChange}
                      variant="outlined"
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Year"
                      name="year"
                      value={year}
                      onChange={onChange}
                      variant="outlined"
                      size="small"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Bio"
                      name="bio"
                      value={bio}
                      onChange={onChange}
                      variant="outlined"
                      size="small"
                      multiline
                      rows={3}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                      <Button
                        variant="outlined"
                        color="secondary"
                        onClick={() => setIsEditing(false)}
                        sx={{ mr: 1 }}
                      >
                        Cancel
                      </Button>
                      <Button type="submit" variant="contained" color="primary">
                        Save Changes
                      </Button>
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            ) : (
              <Box>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" color="textSecondary" gutterBottom>
                      Name
                    </Typography>
                    <Typography variant="body1">{user?.name}</Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" color="textSecondary" gutterBottom>
                      Email
                    </Typography>
                    <Typography variant="body1">{user?.email}</Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" color="textSecondary" gutterBottom>
                      Phone
                    </Typography>
                    <Typography variant="body1">{profile?.phone || 'Not provided'}</Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" color="textSecondary" gutterBottom>
                      College
                    </Typography>
                    <Typography variant="body1">{profile?.college || 'Not provided'}</Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" color="textSecondary" gutterBottom>
                      Department
                    </Typography>
                    <Typography variant="body1">{profile?.department || 'Not provided'}</Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" color="textSecondary" gutterBottom>
                      Year
                    </Typography>
                    <Typography variant="body1">{profile?.year || 'Not provided'}</Typography>
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant="body2" color="textSecondary" gutterBottom>
                      Bio
                    </Typography>
                    <Typography variant="body1">{profile?.bio || 'No bio provided'}</Typography>
                  </Grid>
                </Grid>
              </Box>
            )}
          </Paper>
        </Grid>

        {/* Rider Verification */}
        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <VerifiedUser color="primary" sx={{ mr: 1 }} />
              <Typography variant="h6">Rider Verification</Typography>
            </Box>
            <Divider sx={{ mb: 3 }} />

            <Box sx={{ mb: 3 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={profile?.isRider || false}
                    disabled
                    color="primary"
                  />
                }
                label="Verified Rider"
              />
              {profile?.isRider ? (
                <Alert severity="success" sx={{ mt: 1 }}>
                  You are a verified rider and can offer rides.
                </Alert>
              ) : (
                <Alert severity="info" sx={{ mt: 1 }}>
                  Complete the verification process to become a rider.
                </Alert>
              )}
            </Box>

            <Stepper activeStep={activeStep} orientation="vertical">
              {verificationSteps.map((step, index) => (
                <Step key={step.label} completed={step.completed}>
                  <StepLabel
                    optional={
                      step.completed && (
                        <Typography variant="caption" color="success.main">
                          Verified
                        </Typography>
                      )
                    }
                  >
                    {step.label}
                  </StepLabel>
                  <StepContent>
                    <Typography>{step.description}</Typography>
                    {!step.completed && (
                      <Box sx={{ mt: 2, mb: 1 }}>
                        <input
                          accept="image/*,.pdf"
                          style={{ display: 'none' }}
                          id={`upload-${step.type}`}
                          type="file"
                          onChange={(e) => handleFileChange(e, step.type)}
                        />
                        <label htmlFor={`upload-${step.type}`}>
                          <Button variant="outlined" component="span" sx={{ mr: 1 }}>
                            Select File
                          </Button>
                        </label>
                        {files[step.type] && (
                          <>
                            <Typography variant="caption" sx={{ ml: 1 }}>
                              {files[step.type].name}
                            </Typography>
                            <Button
                              variant="contained"
                              onClick={() => handleFileUpload(step.type)}
                              sx={{ mt: 1 }}
                            >
                              Upload
                            </Button>
                          </>
                        )}
                      </Box>
                    )}
                  </StepContent>
                </Step>
              ))}
            </Stepper>
          </Paper>
        </Grid>

        {/* Account Settings */}
        <Grid item xs={12}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Account Settings
            </Typography>
            <Divider sx={{ mb: 3 }} />

            <Grid container spacing={3}>
              <Grid item xs={12} sm={6} md={4}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Change Password
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Update your account password
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <Button size="small" color="primary">
                      Change Password
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Privacy Settings
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Manage your privacy preferences
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <Button size="small" color="primary">
                      Manage Privacy
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      Delete Account
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      Permanently delete your account
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <Button size="small" color="error">
                      Delete Account
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </>
  );
};

Profile.propTypes = {
  getCurrentProfile: PropTypes.func.isRequired,
  createProfile: PropTypes.func.isRequired,
  uploadDrivingLicense: PropTypes.func.isRequired,
  uploadAadhar: PropTypes.func.isRequired,
  uploadVehicleInfo: PropTypes.func.isRequired,
  auth: PropTypes.object.isRequired,
  profile: PropTypes.object.isRequired
};

const mapStateToProps = (state) => ({
  auth: state.auth,
  profile: state.profile
});

export default connect(mapStateToProps, {
  getCurrentProfile,
  createProfile,
  uploadDrivingLicense,
  uploadAadhar,
  uploadVehicleInfo
})(Profile);