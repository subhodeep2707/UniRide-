import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { forgotPassword } from '../../redux/actions/authActions';
import {
  Container,
  Typography,
  TextField,
  Button,
  Box,
  Paper,
  Alert
} from '@mui/material';

const ForgotPassword = ({ forgotPassword }) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const onChange = (e) => setEmail(e.target.value);

  const onSubmit = async (e) => {
    e.preventDefault();
    forgotPassword(email);
    setSubmitted(true);
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 8, mb: 4 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          <Typography variant="h4" component="h1" align="center" gutterBottom>
            Reset Password
          </Typography>
          <Typography variant="body1" align="center" color="textSecondary" paragraph>
            Enter your SRMIST email address and we'll send you a link to reset your password
          </Typography>

          {submitted ? (
            <Box sx={{ mt: 3 }}>
              <Alert severity="info">
                If an account exists with the email you provided, we've sent password reset instructions to your email address.
              </Alert>
              <Box sx={{ mt: 3, textAlign: 'center' }}>
                <Link to="/login" style={{ textDecoration: 'none' }}>
                  <Button variant="contained" color="primary">
                    Return to Login
                  </Button>
                </Link>
              </Box>
            </Box>
          ) : (
            <Box component="form" onSubmit={onSubmit} noValidate sx={{ mt: 3 }}>
              <TextField
                margin="normal"
                required
                fullWidth
                id="email"
                label="Email Address"
                name="email"
                autoComplete="email"
                value={email}
                onChange={onChange}
                autoFocus
                helperText="Enter your @srmist.edu.in email"
              />
              <Button
                type="submit"
                fullWidth
                variant="contained"
                color="primary"
                sx={{ mt: 3, mb: 2 }}
              >
                Send Reset Link
              </Button>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="body2">
                  Remember your password?{' '}
                  <Link to="/login" style={{ textDecoration: 'none' }}>
                    Sign In
                  </Link>
                </Typography>
              </Box>
            </Box>
          )}
        </Paper>
      </Box>
    </Container>
  );
};

ForgotPassword.propTypes = {
  forgotPassword: PropTypes.func.isRequired
};

export default connect(null, { forgotPassword })(ForgotPassword);