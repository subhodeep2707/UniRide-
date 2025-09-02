import {
  GET_PROFILE,
  PROFILE_ERROR,
  UPDATE_PROFILE,
  UPDATE_RIDER_STATUS,
  UPLOAD_DOCUMENT_SUCCESS,
  UPLOAD_DOCUMENT_FAIL
} from '../types/profileTypes';

const initialState = {
  profile: null,
  loading: true,
  error: {}
};

export default function(state = initialState, action) {
  const { type, payload } = action;

  switch (type) {
    case GET_PROFILE:
    case UPDATE_PROFILE:
    case UPDATE_RIDER_STATUS:
    case UPLOAD_DOCUMENT_SUCCESS:
      return {
        ...state,
        profile: payload,
        loading: false
      };
    case PROFILE_ERROR:
    case UPLOAD_DOCUMENT_FAIL:
      return {
        ...state,
        error: payload,
        loading: false
      };
    default:
      return state;
  }
}