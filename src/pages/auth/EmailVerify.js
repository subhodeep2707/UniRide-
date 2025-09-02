import React, { useEffect, useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { verifyEmail } from '../../redux/actions/authActions';
import {
  Container,
  Typography,
  Button,
  Box,
  Paper,
  CircularProgress
} from '@mui/material';
import { CheckCircle, Error } from '@mui/icons-material';

const EmailVerify = ({ verifyEmail, isAuthenticated }) => {
  const { token } = useParams();
  const [verifying, setVerifying] = useState(true);
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    const verify = async () => {
      try {
        await verifyEmail(token);
        setVerified(true);
        setVerifying(false);
      } catch (err) {
        setVerified(false);
        setVerifying(false);
      }
    };

    verify();
  }, [verifyEmail, token]);

  // Redirect if logged in
  if (isAuthenticated) {
    return <Navigate to="/dashboard" />;
  }

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 8, mb: 4 }}>
        <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h4" component="h1" gutterBottom>
            Email Verification
          </Typography>

          {verifying ? (
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', my: 4 }}>
              <CircularProgress size={60} />
              <Typography variant="body1" sx={{ mt: 2 }}>
                Verifying your email address...
              </Typography>
            </Box>
          ) : verified ? (
            <Box sx={{ my: 4 }}>
              <CheckCircle color="success" sx={{ fontSize: 60, mb: 2 }} />
              <Typography variant="h5" gutterBottom>
                Email Verified Successfully!
              </Typography>
              <Typography variant="body1" paragraph>
                Your email has been verified. You can now log in to your account.
              </Typography>
              <Button
                component={Link}
                to="/login"
                variant="contained"
                color="primary"
                size="large"
                sx={{ mt: 2 }}
              >
                Log In
              </Button>
            </Box>
          ) : (
            <Box sx={{ my: 4 }}>
              <Error color="error" sx={{ fontSize: 60, mb: 2 }} />
              <Typography variant="h5" gutterBottom>
                Verification Failed
              </Typography>
              <Typography variant="body1" paragraph>
                The verification link is invalid or has expired. Please request a new verification email.
              </Typography>
              <Button
                component={Link}
                to="/login"
                variant="contained"
                color="primary"
                size="large"
                sx={{ mt: 2 }}
              >
                Back to Login
              </Button>
            </Box>
          )}
        </Paper>
      </Box>
    </Container>
  );
};

EmailVerify.propTypes = {
  verifyEmail: PropTypes.func.isRequired,
  isAuthenticated: PropTypes.bool
};

const mapStateToProps = (state) => ({
  isAuthenticated: state.auth.isAuthenticated
});

export default connect(mapStateToProps, { verifyEmail })(EmailVerify);