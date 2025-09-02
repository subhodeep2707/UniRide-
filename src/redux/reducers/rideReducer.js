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

const initialState = {
  rides: [],
  ride: null,
  requests: [],
  loading: true,
  error: {}
};

export default function(state = initialState, action) {
  const { type, payload } = action;

  switch (type) {
    case GET_RIDES:
    case GET_USER_RIDES:
      return {
        ...state,
        rides: payload,
        loading: false
      };
    case GET_RIDE:
    case CREATE_RIDE:
    case REQUEST_RIDE:
    case ACCEPT_PASSENGER:
    case COMPLETE_RIDE:
    case UPDATE_RIDE_REQUEST_STATUS:
      return {
        ...state,
        ride: payload,
        loading: false
      };
    case GET_RIDE_REQUESTS:
      return {
        ...state,
        requests: payload.requests,
        loading: false
      };
    case CANCEL_RIDE:
      return {
        ...state,
        rides: state.rides.filter(ride => ride._id !== payload),
        loading: false
      };
    case RIDE_ERROR:
      return {
        ...state,
        error: payload,
        loading: false
      };
    default:
      return state;
  }
}