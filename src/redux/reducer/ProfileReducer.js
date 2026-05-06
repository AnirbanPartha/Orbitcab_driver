import {createSlice} from '@reduxjs/toolkit';
import constants from '../../utils/helpers/constants';
const initialState = {
  profile_status: '',
  error: null,
  isProLoading: false,
  isNSuc: false,
  getUserDetailRes: {},
  updateprofileRes: {},
  updateBankDetailsRes: {},
  getBankDetailsRes: {},
  uploadDocRes: {},
  cityListRes: [],
  updateVehiclesRes: {},
  deleteVehiclesRes: {},
  getLanguagesRes: [],
  setLanguagesRes: {},
  getPagesRes: {},
  getNotificationsRes: [],
  readNotificationsRes: [],
  deleteNotificationsRes: {},
  setNotificationIdRes: [],
  getCancleReasonRes: [],
  getVehicleTypeRes: {},
  disputesListRes: [],
  submitDisputesRes: {},
  sosListingRes: [],
  tabUpdateRes: {},
  myVehicleListRes: [],
  getVDetailsRes: {},
  OnOffBookingModalRes: false,
  updateLicenceCityRes: {},
  sendUpdateRes: {},
  getVehicleBrandRes: [],
  vehicleUpdateRes: {},
  updateVimageRes: {},
};

const ProfileSlice = createSlice({
  name: 'Profile',
  initialState: initialState,
  reducers: {
    getUserDetailRequest(state, action) {
      state.profile_status = action.type;
      state.isProLoading = true;
    },
    getUserDetailSuccess(state, action) {
      state.profile_status = action.type;
      state.getUserDetailRes = action.payload;
      constants.userId = action.payload.id;
      state.isProLoading = false;
    },
    getUserDetailFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isProLoading = false;
    },

    updateProfileRequest(state, action) {
      state.profile_status = action.type;
      state.isProLoading = true;
    },
    updateProfileSuccess(state, action) {
      state.profile_status = action.type;
      state.getUserDetailRes = action.payload;
      state.isProLoading = false;
    },
    updateProfileFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isProLoading = false;
    },

    vehicleUpdateRequest(state, action) {
      state.profile_status = action.type;
      state.isProLoading = true;
    },
    vehicleUpdateSuccess(state, action) {
      state.profile_status = action.type;
      state.vehicleUpdateRes = action.payload;
      state.isProLoading = false;
    },
    vehicleUpdateFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isProLoading = false;
    },

    changePasswordRequest(state, action) {
      state.profile_status = action.type;
      state.isProLoading = true;
    },
    changePasswordSuccess(state, action) {
      state.profile_status = action.type;
      state.changePasswordRes = action.payload;
      state.isProLoading = false;
    },
    changePasswordFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isProLoading = false;
    },

    updateBankDetailsRequest(state, action) {
      state.profile_status = action.type;
      state.isProLoading = true;
    },
    updateBankDetailsSuccess(state, action) {
      state.profile_status = action.type;
      state.updateBankDetailsRes = action.payload;
      state.isProLoading = false;
    },
    updateBankDetailsFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isProLoading = false;
    },

    getBankDetailsRequest(state, action) {
      state.profile_status = action.type;
      state.isProLoading = true;
    },
    getBankDetailsSuccess(state, action) {
      state.profile_status = action.type;
      state.getBankDetailsRes = action.payload;
      state.isProLoading = false;
    },
    getBankDetailsFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isProLoading = false;
    },

    uploadDocRequest(state, action) {
      state.profile_status = action.type;
      state.isProLoading = true;
    },
    uploadDocSuccess(state, action) {
      state.profile_status = action.type;
      state.uploadDocRes = action.payload;
      state.isProLoading = false;
    },
    uploadDocFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isProLoading = false;
    },

    updateVimageRequest(state, action) {
      state.profile_status = action.type;
      state.isProLoading = true;
    },
    updateVimageSuccess(state, action) {
      state.profile_status = action.type;
      state.updateVimageRes = action.payload;
      state.isProLoading = false;
    },
    updateVimageFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isProLoading = false;
    },

    cityListRequest(state, action) {
      state.profile_status = action.type;
      state.isProLoading = true;
    },
    cityListSuccess(state, action) {
      state.profile_status = action.type;
      state.cityListRes = action.payload;
      state.isProLoading = false;
    },
    cityListFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isProLoading = false;
    },

    updateVehiclesRequest(state, action) {
      state.profile_status = action.type;
      state.isProLoading = true;
    },
    updateVehiclesSuccess(state, action) {
      state.profile_status = action.type;
      state.updateVehiclesRes = action.payload;
      state.isProLoading = false;
    },
    updateVehiclesFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isProLoading = false;
    },

    getVehiclesRequest(state, action) {
      state.profile_status = action.type;
      state.isProLoading = true;
    },
    getVehiclesSuccess(state, action) {
      state.profile_status = action.type;
      state.getVehiclesRes = action.payload;
      state.isProLoading = false;
    },
    getVehiclesFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isProLoading = false;
    },

    getPagesRequest(state, action) {
      state.profile_status = action.type;
      state.isProLoading = true;
    },
    getPagesSuccess(state, action) {
      state.profile_status = action.type;
      state.getPagesRes = action.payload;
      state.isProLoading = false;
    },
    getPagesFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isProLoading = false;
    },

    getLanguagesRequest(state, action) {
      state.profile_status = action.type;
      state.isProLoading = true;
    },
    getLanguagesSuccess(state, action) {
      state.profile_status = action.type;
      state.getLanguagesRes = action.payload;
      state.isProLoading = false;
    },
    getLanguagesFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isProLoading = false;
    },

    setLanguagesRequest(state, action) {
      state.profile_status = action.type;
      state.isProLoading = true;
    },
    setLanguagesSuccess(state, action) {
      state.profile_status = action.type;
      state.setLanguagesRes = action.payload;
      state.isProLoading = false;
    },
    setLanguagesFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isProLoading = false;
    },

    deleteVehiclesRequest(state, action) {
      state.profile_status = action.type;
      state.isProLoading = true;
    },
    deleteVehiclesSuccess(state, action) {
      state.profile_status = action.type;
      state.myVehicleListRes = action.payload;
      state.isProLoading = false;
    },
    deleteVehiclesFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isProLoading = false;
    },

    getNotificationsRequest(state, action) {
      state.profile_status = action.type;
      state.isProLoading = true;
    },
    getNotificationsSuccess(state, action) {
      state.profile_status = action.type;
      state.getNotificationsRes = action.payload;
      state.isProLoading = false;
    },
    getNotificationsFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isProLoading = false;
    },

    readNotificationsRequest(state, action) {
      state.profile_status = action.type;
      state.isProLoading = true;
    },
    readNotificationsSuccess(state, action) {
      state.profile_status = action.type;
      state.readNotificationsRes = action.payload;
      state.isProLoading = false;
    },
    readNotificationsFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isProLoading = false;
    },

    getCancleReasonRequest(state, action) {
      state.profile_status = action.type;
      state.isProLoading = true;
    },
    getCancleReasonSuccess(state, action) {
      state.profile_status = action.type;
      state.getCancleReasonRes = action.payload;
      state.isProLoading = false;
    },
    getCancleReasonFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isProLoading = false;
    },

    deleteNotificationsRequest(state, action) {
      state.profile_status = action.type;
      state.isProLoading = true;
    },
    deleteNotificationsSuccess(state, action) {
      state.profile_status = action.type;
      state.deleteNotificationsRes = action.payload;
      state.isProLoading = false;
      state.isNSuc = true;
    },
    deleteNotificationsFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isProLoading = false;
    },

    setNotificationId(state, action) {
      state.profile_status = action.type;
      state.setNotificationIdRes = action.payload;
      state.isProLoading = false;
    },

    getVehicleTypeRequest(state, action) {
      state.profile_status = action.type;
      state.isProLoading = true;
    },
    getVehicleTypeSuccess(state, action) {
      state.profile_status = action.type;
      state.getVehicleTypeRes = action.payload;
      state.isProLoading = false;
    },
    getVehicleTypeFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isProLoading = false;
    },

    disputesListRequest(state, action) {
      state.profile_status = action.type;
      state.isProLoading = true;
    },
    disputesListSuccess(state, action) {
      state.profile_status = action.type;
      state.disputesListRes = action.payload;
      state.isProLoading = false;
    },
    disputesListFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isProLoading = false;
    },

    submitDisputesRequest(state, action) {
      state.profile_status = action.type;
      state.isProLoading = true;
    },
    submitDisputesSuccess(state, action) {
      state.profile_status = action.type;
      state.submitDisputesRes = action.payload;
      state.isProLoading = false;
    },
    submitDisputesFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isProLoading = false;
    },

    sosListingRequest(state, action) {
      state.profile_status = action.type;
      state.isProLoading = true;
    },
    sosListingSuccess(state, action) {
      state.profile_status = action.type;
      state.sosListingRes = action.payload;
      state.isProLoading = false;
    },
    sosListingFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isProLoading = false;
    },

    tabUpdateRequest(state, action) {
      state.profile_status = action.type;
      state.isProLoading = true;
    },
    tabUpdateSuccess(state, action) {
      state.profile_status = action.type;
      state.tabUpdateRes = action.payload;
      state.isProLoading = false;
    },
    tabUpdateFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isProLoading = false;
    },

    myVehicleListRequest(state, action) {
      state.profile_status = action.type;
      state.isProLoading = true;
    },
    myVehicleListSuccess(state, action) {
      state.profile_status = action.type;
      state.myVehicleListRes = action.payload;
      state.isProLoading = false;
    },
    myVehicleListFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isProLoading = false;
    },

    setAsPrimaryRequest(state, action) {
      state.profile_status = action.type;
      state.isProLoading = true;
    },
    setAsPrimarySuccess(state, action) {
      state.profile_status = action.type;
      state.myVehicleListRes = action.payload;
      state.isProLoading = false;
    },
    setAsPrimaryFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isProLoading = false;
    },

    getVDetailsRequest(state, action) {
      state.profile_status = action.type;
      state.isProLoading = true;
    },
    getVDetailsSuccess(state, action) {
      state.profile_status = action.type;
      state.getVDetailsRes = action.payload;
      state.isProLoading = false;
    },
    getVDetailsFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isProLoading = false;
    },

    updateLicenceCityRequest(state, action) {
      state.profile_status = action.type;
      state.isProLoading = true;
    },
    updateLicenceCitySuccess(state, action) {
      state.profile_status = action.type;
      state.updateLicenceCityRes = action.payload;
      state.isProLoading = false;
    },
    updateLicenceCityFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isProLoading = false;
    },

    sendUpdateRequest(state, action) {
      state.status = action.type;
      state.bookingLoading = true;
    },
    sendUpdateSuccess(state, action) {
      state.status = action.type;
      state.sendUpdateRes = action.payload;
      state.bookingLoading = false;
    },
    sendUpdateFailure(state, action) {
      state.status = action.type;
      state.error = action.payload;
      state.bookingLoading = false;
    },

    getVehicleBrandRequest(state, action) {
      state.status = action.type;
      state.bookingLoading = true;
    },
    getVehicleBrandSuccess(state, action) {
      state.status = action.type;
      state.getVehicleBrandRes = action.payload;
      state.bookingLoading = false;
    },
    getVehicleBrandFailure(state, action) {
      state.status = action.type;
      state.error = action.payload;
      state.bookingLoading = false;
    },

    OnOffBookingModal(state, action) {
      state.profile_status = action.type;
      state.OnOffBookingModalRes = action.payload;
      state.isProLoading = false;
    },

    freeCallRequest(state, action) {
      state.profile_status = action.type;
      state.isProLoading = true;
    },
    freeCallSuccess(state, action) {
      state.profile_status = action.type;
      state.isProLoading = false;
    },
    freeCallFailure(state, action) {
      state.profile_status = action.type;
      state.error = action.payload;
      state.isProLoading = false;
    },
  },
});

export const {
  freeCallRequest,
  freeCallSuccess,
  freeCallFailure,

  getUserDetailRequest,
  getUserDetailSuccess,
  getUserDetailFailure,

  updateProfileRequest,
  updateProfileSuccess,
  updateProfileFailure,

  changePasswordRequest,
  changePasswordSuccess,
  changePasswordFailure,

  updateBankDetailsRequest,
  updateBankDetailsSuccess,
  updateBankDetailsFailure,

  getBankDetailsRequest,
  getBankDetailsSuccess,
  getBankDetailsFailure,

  uploadDocRequest,
  uploadDocSuccess,
  uploadDocFailure,

  cityListRequest,
  cityListSuccess,
  cityListFailure,

  updateVehiclesRequest,
  updateVehiclesSuccess,
  updateVehiclesFailure,

  getVehiclesRequest,
  getVehiclesSuccess,
  getVehiclesFailure,

  deleteVehiclesRequest,
  deleteVehiclesSuccess,
  deleteVehiclesFailure,

  getLanguagesRequest,
  getLanguagesSuccess,
  getLanguagesFailure,

  setLanguagesRequest,
  setLanguagesSuccess,
  setLanguagesFailure,

  getPagesRequest,
  getPagesSuccess,
  getPagesFailure,

  getNotificationsRequest,
  getNotificationsSuccess,
  getNotificationsFailure,

  readNotificationsRequest,
  readNotificationsSuccess,
  readNotificationsFailure,

  deleteNotificationsRequest,
  deleteNotificationsSuccess,
  deleteNotificationsFailure,

  setNotificationId,

  getCancleReasonRequest,
  getCancleReasonSuccess,
  getCancleReasonFailure,

  getVehicleTypeRequest,
  getVehicleTypeSuccess,
  getVehicleTypeFailure,

  disputesListRequest,
  disputesListSuccess,
  disputesListFailure,

  submitDisputesRequest,
  submitDisputesSuccess,
  submitDisputesFailure,

  sosListingRequest,
  sosListingSuccess,
  sosListingFailure,

  tabUpdateRequest,
  tabUpdateSuccess,
  tabUpdateFailure,

  myVehicleListRequest,
  myVehicleListSuccess,
  myVehicleListFailure,

  setAsPrimaryRequest,
  setAsPrimarySuccess,
  setAsPrimaryFailure,

  getVDetailsRequest,
  getVDetailsSuccess,
  getVDetailsFailure,

  OnOffBookingModal,

  sendUpdateRequest,
  sendUpdateSuccess,
  sendUpdateFailure,

  updateLicenceCityRequest,
  updateLicenceCitySuccess,
  updateLicenceCityFailure,

  getVehicleBrandRequest,
  getVehicleBrandSuccess,
  getVehicleBrandFailure,

  vehicleUpdateRequest,
  vehicleUpdateSuccess,
  vehicleUpdateFailure,

  updateVimageRequest,
  updateVimageSuccess,
  updateVimageFailure,
} = ProfileSlice.actions;
export default ProfileSlice.reducer;
