import axios from 'axios';
import {
  GET_RIDES,
  GET_RIDE,
  RIDE_ERROR,
  CREATE_RIDE,
  REQUEST_RIDE,
  ACCEPT_PASSENGER,
  COMPLETE_RIDE,
  CANCEL_RIDE,
  GET_USER_RIDES,
  GET_RIDE_REQUESTS,
  UPDATE_RIDE_REQUEST_STATUS
} from '../types/rideTypes';
import { setAlert } from './alertActions';

// Get all rides
export const getRides = () => async dispatch => {
  try {
    const res = await axios.get('/api/rides');

    dispatch({
      type: GET_RIDES,
      payload: res.data
    });
  } catch (err) {
    dispatch({
      type: RIDE_ERROR,
      payload: { msg: err.response.statusText, status: err.response.status }
    });
  }
};

// Get ride by ID
export const getRideById = (id) => async dispatch => {
  try {
    const res = await axios.get(`/api/rides/${id}`);

    dispatch({
      type: GET_RIDE,
      payload: res.data
    });
  } catch (err) {
    dispatch({
      type: RIDE_ERROR,
      payload: { msg: err.response.statusText, status: err.response.status }
    });
  }
};

// Create a new ride
export const createRide = (formData, history) => async dispatch => {
  try {
    const config = {
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const res = await axios.post('/api/rides', formData, config);

    dispatch({
      type: CREATE_RIDE,
      payload: res.data
    });

    dispatch(setAlert('Ride created successfully', 'success'));

    history.push(`/rides/${res.data._id}`);
  } catch (err) {
    const errors = err.response.data.errors;

    if (errors) {
      errors.forEach(error => dispatch(setAlert(error.msg, 'error')));
    }

    dispatch({
      type: RIDE_ERROR,
      payload: { msg: err.response.statusText, status: err.response.status }
    });
  }
};

// Request to join a ride
export const requestRide = (rideId, formData) => async dispatch => {
  try {
    const config = {
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const res = await axios.post(`/api/rides/${rideId}/request`, formData, config);

    dispatch({
      type: REQUEST_RIDE,
      payload: res.data
    });

    dispatch(setAlert('Ride request sent successfully', 'success'));
  } catch (err) {
    const errors = err.response.data.errors;

    if (errors) {
      errors.forEach(error => dispatch(setAlert(error.msg, 'error')));
    }

    dispatch({
      type: RIDE_ERROR,
      payload: { msg: err.response.statusText, status: err.response.status }
    });
  }
};

// Accept a passenger request
export const acceptPassenger = (rideId, userId) => async dispatch => {
  try {
    const res = await axios.put(`/api/rides/${rideId}/accept/${userId}`);

    dispatch({
      type: ACCEPT_PASSENGER,
      payload: res.data
    });

    dispatch(setAlert('Passenger request accepted', 'success'));
  } catch (err) {
    dispatch({
      type: RIDE_ERROR,
      payload: { msg: err.response.statusText, status: err.response.status }
    });
  }
};

// Complete a ride
export const completeRide = (rideId) => async dispatch => {
  try {
    const res = await axios.put(`/api/rides/${rideId}/complete`);

    dispatch({
      type: COMPLETE_RIDE,
      payload: res.data
    });

    dispatch(setAlert('Ride marked as completed', 'success'));
  } catch (err) {
    dispatch({
      type: RIDE_ERROR,
      payload: { msg: err.response.statusText, status: err.response.status }
    });
  }
};