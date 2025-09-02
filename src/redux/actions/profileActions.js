import axios from 'axios';
import {
  GET_PROFILE,
  PROFILE_ERROR,
  UPDATE_PROFILE,
  UPDATE_RIDER_STATUS,
  UPLOAD_DOCUMENT_SUCCESS,
  UPLOAD_DOCUMENT_FAIL
} from '../types/profileTypes';
import { setAlert } from './alertActions';

// Get current user's profile
export const getCurrentProfile = () => async dispatch => {
  try {
    const res = await axios.get('/api/profile/me');

    dispatch({
      type: GET_PROFILE,
      payload: res.data
    });
  } catch (err) {
    dispatch({
      type: PROFILE_ERROR,
      payload: { msg: err.response.statusText, status: err.response.status }
    });
  }
};

// Create or update profile
export const createProfile = (formData, history, edit = false) => async dispatch => {
  try {
    const config = {
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const res = await axios.post('/api/profile', formData, config);

    dispatch({
      type: UPDATE_PROFILE,
      payload: res.data
    });

    dispatch(setAlert(edit ? 'Profile Updated' : 'Profile Created', 'success'));

    if (!edit) {
      history.push('/dashboard');
    }
  } catch (err) {
    const errors = err.response.data.errors;

    if (errors) {
      errors.forEach(error => dispatch(setAlert(error.msg, 'error')));
    }

    dispatch({
      type: PROFILE_ERROR,
      payload: { msg: err.response.statusText, status: err.response.status }
    });
  }
};

// Update rider status
export const updateRiderStatus = () => async dispatch => {
  try {
    const res = await axios.put('/api/profile/rider');

    dispatch({
      type: UPDATE_RIDER_STATUS,
      payload: res.data
    });

    dispatch(setAlert('Rider status updated', 'success'));
  } catch (err) {
    dispatch({
      type: PROFILE_ERROR,
      payload: { msg: err.response.statusText, status: err.response.status }
    });
  }
};

// Upload driving license
export const uploadDrivingLicense = (formData) => async dispatch => {
  try {
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    };

    const res = await axios.put('/api/profile/driving-license', formData, config);

    dispatch({
      type: UPLOAD_DOCUMENT_SUCCESS,
      payload: res.data
    });

    dispatch(setAlert('Driving license uploaded successfully', 'success'));
  } catch (err) {
    dispatch({
      type: UPLOAD_DOCUMENT_FAIL,
      payload: { msg: err.response.statusText, status: err.response.status }
    });

    dispatch(setAlert('Failed to upload driving license', 'error'));
  }
};

// Upload Aadhar
export const uploadAadhar = (formData) => async dispatch => {
  try {
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    };

    const res = await axios.put('/api/profile/aadhar', formData, config);

    dispatch({
      type: UPLOAD_DOCUMENT_SUCCESS,
      payload: res.data
    });

    dispatch(setAlert('Aadhar uploaded successfully', 'success'));
  } catch (err) {
    dispatch({
      type: UPLOAD_DOCUMENT_FAIL,
      payload: { msg: err.response.statusText, status: err.response.status }
    });

    dispatch(setAlert('Failed to upload Aadhar', 'error'));
  }
};

// Upload vehicle information
export const uploadVehicleInfo = (formData) => async dispatch => {
  try {
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    };

    const res = await axios.put('/api/profile/vehicle', formData, config);

    dispatch({
      type: UPLOAD_DOCUMENT_SUCCESS,
      payload: res.data
    });

    dispatch(setAlert('Vehicle information uploaded successfully', 'success'));
  } catch (err) {
    dispatch({
      type: UPLOAD_DOCUMENT_FAIL,
      payload: { msg: err.response.statusText, status: err.response.status }
    });

    dispatch(setAlert('Failed to upload vehicle information', 'error'));
  }
};