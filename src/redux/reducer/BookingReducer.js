import {createSlice} from '@reduxjs/toolkit';
const initialState = {
  status: '',
  error: null,
  bookingLoading: false,
  paginationLoader: false,
  ActiveDeactiveRes: {},
  AcceptBookingRes: {},
  RejectBookingRes: {},
  startTripWithOtpRes: {},
  completeTripRes: {},
  cancelTripRes: {},
  reachedLocationRes: {},
  reachedMultiLocationRes: {},
  getOngoingTripRes: {},
  OnCancelTripRes: null,
  submitRatingRes: {},
  updateCurrentlocRes: {},
  getTripHistoryRes: [],
  getTransactionListRes: [],
  submitWithdrawRes: {},
  tripHistoryDetailsRes: {},
  showBookingListRes: [],
  checkPrevDataRes: [],
  sendNotificationRes: {},
  getAllTransactionListRes: [],
  confirmArrivalRes:{}
};

const BookingSlice = createSlice({
  name: 'Booking',
  initialState: initialState,
  reducers: {
    ActiveDeactiveRequest(state, action) {
      state.status = action.type;
      state.bookingLoading = true;
    },
    ActiveDeactiveSuccess(state, action) {
      state.status = action.type;
      state.ActiveDeactiveRes = action.payload;
      state.bookingLoading = false;
    },
    ActiveDeactiveFailure(state, action) {
      state.status = action.type;
      state.error = action.payload;
      state.bookingLoading = false;
    },

    updateCurrentlocRequest(state, action) {
      state.status = action.type;
      // state.bookingLoading = true;
    },
    updateCurrentlocSuccess(state, action) {
      state.status = action.type;
      state.updateCurrentlocRes = action.payload;
      state.bookingLoading = false;
    },
    updateCurrentlocFailure(state, action) {
      state.status = action.type;
      state.error = action.payload;
      state.bookingLoading = false;
    },

    AcceptBookingRequest(state, action) {
      state.status = action.type;
      state.bookingLoading = true;
    },
    AcceptBookingSuccess(state, action) {
      state.status = action.type;
      state.AcceptBookingRes = action.payload;
      state.bookingLoading = false;
    },
    AcceptBookingFailure(state, action) {
      state.status = action.type;
      state.error = action.payload;
      state.bookingLoading = false;
    },

    RejectBookingRequest(state, action) {
      state.status = action.type;
      state.bookingLoading = true;
    },
    RejectBookingSuccess(state, action) {
      state.status = action.type;
      state.RejectBookingRes = action.payload;
      state.bookingLoading = false;
    },
    RejectBookingFailure(state, action) {
      state.status = action.type;
      state.error = action.payload;
      state.bookingLoading = false;
    },

    startTripWithOtpRequest(state, action) {
      state.status = action.type;
      state.bookingLoading = true;
    },
    startTripWithOtpSuccess(state, action) {
      state.status = action.type;
      state.startTripWithOtpRes = action.payload;
      state.bookingLoading = false;
    },
    startTripWithOtpFailure(state, action) {
      state.status = action.type;
      state.error = action.payload;
      state.bookingLoading = false;
    },

    completeTripRequest(state, action) {
      state.status = action.type;
      state.bookingLoading = true;
    },
    completeTripSuccess(state, action) {
      state.status = action.type;
      state.completeTripRes = action.payload;
      state.bookingLoading = false;
    },
    completeTripFailure(state, action) {
      state.status = action.type;
      state.error = action.payload;
      state.bookingLoading = false;
    },

    cancelTripRequest(state, action) {
      state.status = action.type;
      state.bookingLoading = true;
    },
    cancelTripSuccess(state, action) {
      state.status = action.type;
      state.cancelTripRes = action.payload;
      state.bookingLoading = false;
    },
    cancelTripFailure(state, action) {
      state.status = action.type;
      state.error = action.payload;
      state.bookingLoading = false;
    },

    reachedLocationRequest(state, action) {
      state.status = action.type;
      state.bookingLoading = true;
    },
    reachedLocationSuccess(state, action) {
      state.status = action.type;
      state.reachedLocationRes = action.payload;
      state.bookingLoading = false;
    },
    reachedLocationFailure(state, action) {
      state.status = action.type;
      state.error = action.payload;
      state.bookingLoading = false;
    },

    reachedMultiLocationRequest(state, action) {
      state.status = action.type;
      state.bookingLoading = true;
    },
    reachedMultiLocationSuccess(state, action) {
      state.status = action.type;
      state.reachedMultiLocationRes = action.payload;
      state.bookingLoading = false;
    },
    reachedMultiLocationFailure(state, action) {
      state.status = action.type;
      state.error = action.payload;
      state.bookingLoading = false;
    },

    getOngoingTripRequest(state, action) {
      state.status = action.type;
      state.bookingLoading = true;
    },
    getOngoingTripSuccess(state, action) {
      state.status = action.type;
      state.getOngoingTripRes = action.payload;
      state.bookingLoading = false;
    },
    getOngoingTripFailure(state, action) {
      state.status = action.type;
      state.error = action.payload;
      state.bookingLoading = false;
    },

    getTripHistoryRequest(state, action) {
      state.status = action.type;
      state.bookingLoading = true;
    },
    getTripHistorySuccess(state, action) {
      state.status = action.type;
      state.getTripHistoryRes = action.payload;
      state.bookingLoading = false;
    },
    getTripHistoryFailure(state, action) {
      state.status = action.type;
      state.error = action.payload;
      state.bookingLoading = false;
    },

    getAllTransactionListRequest(state, action) {
      state.status = action.type;
      state.bookingLoading = true;
    },
    getAllTransactionListSuccess(state, action) {
      state.status = action.type;
      state.getAllTransactionListRes = action.payload;
      state.bookingLoading = false;
    },
    getAllTransactionListFailure(state, action) {
      state.status = action.type;
      state.error = action.payload;
      state.bookingLoading = false;
    },

    getTransactionListRequest(state, action) {
      state.Main_status = action.type;
      if (action?.payload?.page_no == 1) {
        state.bookingLoading = true;
        state.getTransactionListRes = [];
      } else {
        state.paginationLoader = true;
      }
    },
    getTransactionListSuccess(state, action) {
      state.Main_status = action.type;
      state.paginationLoader = false;
      if (action?.payload?.length != 0)
        state.getTransactionListRes = [
          ...state.getTransactionListRes,
          ...action.payload,
        ];
      state.bookingLoading = false;
    },
    getTransactionListFailure(state, action) {
      state.Main_status = action.type;
      state.error = action.payload;
      state.bookingLoading = false;
      state.paginationLoader = false;
    },

    submitRatingRequest(state, action) {
      state.status = action.type;
      state.bookingLoading = true;
    },
    submitRatingSuccess(state, action) {
      state.status = action.type;
      state.submitRatingRes = action.payload;
      state.bookingLoading = false;
    },
    submitRatingFailure(state, action) {
      state.status = action.type;
      state.error = action.payload;
      state.bookingLoading = false;
    },

    tripHistoryDetailsRequest(state, action) {
      state.status = action.type;
      state.bookingLoading = true;
    },
    tripHistoryDetailsSuccess(state, action) {
      state.status = action.type;
      state.tripHistoryDetailsRes = action.payload;
      state.bookingLoading = false;
    },
    tripHistoryDetailsFailure(state, action) {
      state.status = action.type;
      state.error = action.payload;
      state.bookingLoading = false;
    },

    submitWithdrawRequest(state, action) {
      state.status = action.type;
      state.bookingLoading = true;
    },
    submitWithdrawSuccess(state, action) {
      state.status = action.type;
      state.submitWithdrawRes = action.payload;
      state.bookingLoading = false;
    },
    submitWithdrawFailure(state, action) {
      state.status = action.type;
      state.error = action.payload;
      state.bookingLoading = false;
    },

    showBookingListRequest(state, action) {
      state.status = action.type;
      state.bookingLoading = true;
    },
    showBookingListSuccess(state, action) {
      state.status = action.type;
      state.showBookingListRes = action.payload;
      state.bookingLoading = false;
    },
    showBookingListFailure(state, action) {
      state.status = action.type;
      state.error = action.payload;
      state.bookingLoading = false;
    },

    checkPrevDataRequest(state, action) {
      state.status = action.type;
      state.bookingLoading = true;
    },
    checkPrevDataSuccess(state, action) {
      state.status = action.type;
      state.checkPrevDataRes = action.payload;
      state.bookingLoading = false;
    },
    checkPrevDataFailure(state, action) {
      state.status = action.type;
      state.error = action.payload;
      state.bookingLoading = false;
    },

    sendNotificationRequest(state, action) {
      state.status = action.type;
      state.bookingLoading = true;
    },
    sendNotificationSuccess(state, action) {
      state.status = action.type;
      state.sendNotificationRes = action.payload;
      state.bookingLoading = false;
    },
    sendNotificationFailure(state, action) {
      state.status = action.type;
      state.error = action.payload;
      state.bookingLoading = false;
    },

    confirmArrivalRequest(state, action) {
      state.status = action.type;
      state.bookingLoading = true;
    },
    confirmArrivalSuccess(state, action) {
      state.status = action.type;
      state.confirmArrivalRes = action.payload;
      state.bookingLoading = false;
    },
    confirmArrivalFailure(state, action) {
      state.status = action.type;
      state.error = action.payload;
      state.bookingLoading = false;
    },

    OnCancelTrip(state, action) {
      state.status = action.type;
      state.OnCancelTripRes = action.payload;
      state.bookingLoading = false;
    },

    previousDataSuccess(state, action) {
      state.status = action.type;
      state.AcceptBookingRes = action.payload;
      state.bookingLoading = false;
    },
  },
});

export const {
  ActiveDeactiveRequest,
  ActiveDeactiveSuccess,
  ActiveDeactiveFailure,

  AcceptBookingRequest,
  AcceptBookingSuccess,
  AcceptBookingFailure,

  RejectBookingRequest,
  RejectBookingSuccess,
  RejectBookingFailure,

  startTripWithOtpRequest,
  startTripWithOtpSuccess,
  startTripWithOtpFailure,

  completeTripRequest,
  completeTripSuccess,
  completeTripFailure,

  cancelTripRequest,
  cancelTripSuccess,
  cancelTripFailure,

  reachedLocationRequest,
  reachedLocationSuccess,
  reachedLocationFailure,

  reachedMultiLocationRequest,
  reachedMultiLocationSuccess,
  reachedMultiLocationFailure,

  getOngoingTripRequest,
  getOngoingTripSuccess,
  getOngoingTripFailure,

  submitRatingRequest,
  submitRatingSuccess,
  submitRatingFailure,

  updateCurrentlocRequest,
  updateCurrentlocSuccess,
  updateCurrentlocFailure,

  getTripHistoryRequest,
  getTripHistorySuccess,
  getTripHistoryFailure,

  getTransactionListRequest,
  getTransactionListSuccess,
  getTransactionListFailure,

  getAllTransactionListRequest,
  getAllTransactionListSuccess,
  getAllTransactionListFailure,

  submitWithdrawRequest,
  submitWithdrawSuccess,
  submitWithdrawFailure,

  OnCancelTrip,

  tripHistoryDetailsRequest,
  tripHistoryDetailsSuccess,
  tripHistoryDetailsFailure,

  showBookingListRequest,
  showBookingListSuccess,
  showBookingListFailure,

  checkPrevDataRequest,
  checkPrevDataSuccess,
  checkPrevDataFailure,

  sendNotificationRequest,
  sendNotificationSuccess,
  sendNotificationFailure,

  previousDataSuccess,

  confirmArrivalRequest,
  confirmArrivalSuccess,
  confirmArrivalFailure
} = BookingSlice.actions;
export default BookingSlice.reducer;
