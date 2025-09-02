import axios from 'axios';
import {
  REGISTER_SUCCESS,
  REGISTER_FAIL,
  USER_LOADED,
  AUTH_ERROR,
  LOGIN_SUCCESS,
  LOGIN_FAIL,
  LOGOUT,
  VERIFY_EMAIL_SUCCESS,
  VERIFY_EMAIL_FAIL,
  PASSWORD_RESET_SUCCESS,
  PASSWORD_RESET_FAIL
} from '../types/authTypes';
import { setAlert } from './alertActions';
import setAuthToken from '../../utils/setAuthToken';

// Load User
export const loadUser = () => async dispatch => {
  if (localStorage.token) {
    setAuthToken(localStorage.token);
  }

  try {
    const res = await axios.get('/api/auth');

    dispatch({
      type: USER_LOADED,
      payload: res.data
    });
  } catch (err) {
    dispatch({
      type: AUTH_ERROR
    });
  }
};

// Register User
export const register = ({ name, email, password }) => async dispatch => {
  const config = {
    headers: {
      'Content-Type': 'application/json'
    }
  };

  const body = JSON.stringify({ name, email, password });

  try {
    const res = await axios.post('/api/users', body, config);

    dispatch({
      type: REGISTER_SUCCESS,
      payload: res.data
    });

    dispatch(setAlert('Registration successful! Please check your email to verify your account.', 'success'));
  } catch (err) {
    const errors = err.response.data.errors;

    if (errors) {
      errors.forEach(error => dispatch(setAlert(error.msg, 'error')));
    }

    dispatch({
      type: REGISTER_FAIL,
      payload: { msg: err.response.statusText, status: err.response.status }
    });
  }
};

// Login User
export const login = (email, password) => async dispatch => {
  const config = {
    headers: {
      'Content-Type': 'application/json'
    }
  };

  const body = JSON.stringify({ email, password });

  try {
    const res = await axios.post('/api/auth/login', body, config);

    dispatch({
      type: LOGIN_SUCCESS,
      payload: res.data
    });

    dispatch(loadUser());
  } catch (err) {
    const errors = err.response.data.errors;

    if (errors) {
      errors.forEach(error => dispatch(setAlert(error.msg, 'error')));
    }

    dispatch({
      type: LOGIN_FAIL,
      payload: { msg: err.response.statusText, status: err.response.status }
    });
  }
};

// Verify Email
export const verifyEmail = (token) => async dispatch => {
  try {
    const res = await axios.get(`/api/auth/verify-email/${token}`);

    dispatch({
      type: VERIFY_EMAIL_SUCCESS,
      payload: res.data
    });

    dispatch(setAlert('Email verified successfully! You can now login.', 'success'));
  } catch (err) {
    dispatch({
      type: VERIFY_EMAIL_FAIL,
      payload: { msg: err.response.statusText, status: err.response.status }
    });

    dispatch(setAlert('Email verification failed. The token may be invalid or expired.', 'error'));
  }
};

// Reset Password
export const resetPassword = (resetToken, password) => async dispatch => {
  const config = {
    headers: {
      'Content-Type': 'application/json'
    }
  };

  const body = JSON.stringify({ password });

  try {
    const res = await axios.put(`/api/auth/reset-password/${resetToken}`, body, config);

    dispatch({
      type: PASSWORD_RESET_SUCCESS,
      payload: res.data
    });

    dispatch(setAlert('Password reset successful! You can now login with your new password.', 'success'));
  } catch (err) {
    dispatch({
      type: PASSWORD_RESET_FAIL,
      payload: { msg: err.response.statusText, status: err.response.status }
    });

    dispatch(setAlert('Password reset failed. The token may be invalid or expired.', 'error'));
  }
};

// Forgot Password
export const forgotPassword = (email) => async dispatch => {
  const config = {
    headers: {
      'Content-Type': 'application/json'
    }
  };

  const body = JSON.stringify({ email });

  try {
    await axios.post('/api/auth/forgot-password', body, config);

    dispatch(setAlert('Password reset email sent! Please check your email.', 'success'));
  } catch (err) {
    dispatch(setAlert('Failed to send password reset email. Please try again.', 'error'));
  }
};

// Logout
export const logout = () => dispatch => {
  dispatch({ type: LOGOUT });
};