import {createSlice} from '@reduxjs/toolkit';
const initialState = {
  auth_status: '',
  token: null,
  email: null,
  error: null,
  isLoading: true,
  loading: false,
  loginResponse: {},
  OTPVerifyResponse: {},
  resentOtpResponse: {},
  registrationResponse: {},
  forgetPasswordResponse: {},
  resetPasswordResponse: {},
  typeCheckRes: {},
  logOutRes: '',
  docCheckRes: false,
  checkDocumentRes: {},
  FCMtoken: '',
};

const AuthSlice = createSlice({
  name: 'Auth',
  initialState: initialState,
  reducers: {
    tokenRequest(state, action) {
      state.auth_status = action.type;
      state.isLoading = true;
    },
    tokenSuccess(state, action) {
      state.auth_status = action.type;
      state.isLoading = false;
      state.token = action?.payload?.token ?? null;
    },
    tokenFailure(state, action) {
      state.auth_status = action.type;
      state.isLoading = false;
      state.error = action.payload;
    },

    loginRequest(state, action) {
      state.auth_status = action.type;
      state.loading = true;
    },
    loginSuccess(state, action) {
      state.auth_status = action.type;
      state.loginResponse = action.payload;
      state.loading = false;
    },
    loginFailure(state, action) {
      state.auth_status = action.type;
      state.error = action.payload;
      state.loading = false;
    },

    registrationRequest(state, action) {
      state.auth_status = action.type;
      state.loading = true;
    },
    registrationSuccess(state, action) {
      state.auth_status = action.type;
      state.registrationResponse = action.payload;
      state.loading = false;
    },
    registrationFailure(state, action) {
      state.auth_status = action.type;
      state.error = action.payload;
      state.loading = false;
    },

    OTPVerifyRequest(state, action) {
      state.auth_status = action.type;
      state.loading = true;
    },
    OTPVerifySuccess(state, action) {
      state.auth_status = action.type;
      state.OTPVerifyResponse = action.payload;
      state.loading = false;
    },
    OTPVerifyFailure(state, action) {
      state.auth_status = action.type;
      state.error = action.payload;
      state.loading = false;
    },

    resentOtpRequest(state, action) {
      state.auth_status = action.type;
      state.loading = true;
    },
    resentOtpSuccess(state, action) {
      state.auth_status = action.type;
      state.forgetPasswordResponse = action.payload;
      state.loading = false;
    },
    resentOtpFailure(state, action) {
      state.auth_status = action.type;
      state.error = action.payload;
      state.loading = false;
    },

    forgetPasswordRequest(state, action) {
      state.auth_status = action.type;
      state.loading = true;
    },
    forgetPasswordSuccess(state, action) {
      state.auth_status = action.type;
      state.forgetPasswordResponse = action.payload;
      state.loading = false;
    },
    forgetPasswordFailure(state, action) {
      state.auth_status = action.type;
      state.error = action.payload;
      state.loading = false;
    },

    resetPasswordRequest(state, action) {
      state.auth_status = action.type;
      state.loading = true;
    },
    resetPasswordSuccess(state, action) {
      state.auth_status = action.type;
      state.resetPasswordResponse = action.payload;
      state.loading = false;
    },
    resetPasswordFailure(state, action) {
      state.auth_status = action.type;
      state.error = action.payload;
      state.loading = false;
    },

    checkDocumentRequest(state, action) {
      state.auth_status = action.type;
      state.loading = true;
    },
    checkDocumentSuccess(state, action) {
      state.auth_status = action.type;
      state.checkDocumentRes = action.payload;
      state.loading = false;
    },
    checkDocumentFailure(state, action) {
      state.auth_status = action.type;
      state.error = action.payload;
      state.loading = false;
    },

    typeCheckRequest(state, action) {
      state.auth_status = action.type;
      state.typeCheckRes = action.payload;
      // state.loading = false;
    },

    docCheckRequest(state, action) {
      state.auth_status = action.type;
      state.docCheckRes = action.payload;
      state.loading = false;
    },

    logOutRequest(state, action) {
      state.auth_status = action.type;
      state.loading = true;
    },
    logOutSuccess(state, action) {
      state.auth_status = action.type;
      state.logOutRes = 'Logout';
      state.loading = false;
    },
    logOutFailure(state, action) {
      state.auth_status = action.type;
      state.error = action.payload;
      state.loading = false;
    },

    setFCMtokenSuccess(state, action) {
      state.auth_status = action.type;
      state.FCMtoken = action.payload;
      state.loading = false;
    },
  },
});

export const {
  tokenRequest,
  tokenSuccess,
  tokenFailure,

  loginRequest,
  loginSuccess,
  loginFailure,

  logOutRequest,
  logOutSuccess,
  logOutFailure,

  OTPVerifyRequest,
  OTPVerifySuccess,
  OTPVerifyFailure,

  resentOtpRequest,
  resentOtpSuccess,
  resentOtpFailure,

  registrationRequest,
  registrationFailure,
  registrationSuccess,

  forgetPasswordRequest,
  forgetPasswordSuccess,
  forgetPasswordFailure,

  resetPasswordRequest,
  resetPasswordSuccess,
  resetPasswordFailure,

  typeCheckRequest,

  docCheckRequest,

  checkDocumentRequest,
  checkDocumentSuccess,
  checkDocumentFailure,

  setFCMtokenSuccess,
} = AuthSlice.actions;
export default AuthSlice.reducer;
