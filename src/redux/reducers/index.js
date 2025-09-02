import { combineReducers } from 'redux';
import authReducer from './authReducer';
import alertReducer from './alertReducer';
import profileReducer from './profileReducer';
import rideReducer from './rideReducer';
import communityReducer from './communityReducer';

export default combineReducers({
  auth: authReducer,
  alert: alertReducer,
  profile: profileReducer,
  ride: rideReducer,
  community: communityReducer
});