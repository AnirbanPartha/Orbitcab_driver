import { call, put, select, takeLatest } from 'redux-saga/effects';
import { getApi, postApi } from '../utils/helpers/ApiRequest';
import { goBack, navigate } from '../utils/helpers/RootNaivgation';
import Toast from '../utils/helpers/Toast';
import _ from 'lodash';
import {
  AcceptBookingFailure,
  AcceptBookingSuccess,
  ActiveDeactiveFailure,
  ActiveDeactiveSuccess,
  RejectBookingFailure,
  RejectBookingSuccess,
  cancelTripFailure,
  cancelTripSuccess,
  checkPrevDataFailure,
  checkPrevDataSuccess,
  completeTripFailure,
  completeTripSuccess,
  confirmArrivalFailure,
  confirmArrivalSuccess,
  getAllTransactionListFailure,
  getAllTransactionListSuccess,
  getOngoingTripFailure,
  getOngoingTripSuccess,
  getTransactionListFailure,
  getTransactionListSuccess,
  getTripHistoryFailure,
  getTripHistorySuccess,
  reachedLocationFailure,
  reachedLocationSuccess,
  reachedMultiLocationFailure,
  reachedMultiLocationSuccess,
  sendNotificationFailure,
  sendNotificationSuccess,
  showBookingListFailure,
  showBookingListSuccess,
  startTripWithOtpFailure,
  startTripWithOtpSuccess,
  submitRatingFailure,
  submitRatingSuccess,
  submitWithdrawFailure,
  submitWithdrawSuccess,
  tripHistoryDetailsFailure,
  tripHistoryDetailsSuccess,
  updateCurrentlocFailure,
  updateCurrentlocSuccess,
} from '../redux/reducer/BookingReducer';
import store from '../redux/store';
import {
  getUserDetailRequest,
  OnOffBookingModal,
} from '../redux/reducer/ProfileReducer';
const getItems = state => state.AuthReducer;

// export function* getUserDetailSaga() {
//   const items = yield select(getItems);
//   let header = {
//     Accept: 'application/json',
//     contenttype: 'application/json',
//     token: items.token,
//   };
//   try {
//     let response = yield call(getApi,'driver/get-profile', header);
//     // console.log('getUserDetailRes', response?.data?.data);
//     yield put(getUserDetailSuccess(response?.data?.data));
//   } catch (error) {
//     console.log(error?.response);
//     yield put(getUserDetailFailure(error?.response ? error.response : error));
//   }
// }

export function* ActiveDeactiveSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'multipart/form-data',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'driver/change-status',
      action.payload,
      header,
    );
    yield put(ActiveDeactiveSuccess(response.data?.data));
    store.dispatch(getUserDetailRequest());
    // Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);
    yield put(ActiveDeactiveFailure(error?.response ? error.response : error));
  }
}

export function* updateCurrentlocSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'multipart/form-data',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'driver/update-current-loc',
      action.payload,
      header,
    );
    yield put(updateCurrentlocSuccess(response.data?.data));
    store.dispatch(getUserDetailRequest());
    // Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);
    yield put(
      updateCurrentlocFailure(error?.response ? error.response : error),
    );
  }
}

export function* AcceptBookingSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'driver/accept-reject',
      action.payload,
      header,
    );
    yield put(AcceptBookingSuccess(response.data?.data));
    Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);
    if (error?.response?.status == 403) {
      Toast(error?.response?.data?.message);
    } else {
      Toast('Something went wrong');
    }
    yield put(AcceptBookingFailure(error?.response ? error.response : error));
  }
}

export function* RejectBookingSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'driver/accept-reject',
      action.payload,
      header,
    );
    yield put(RejectBookingSuccess(response.data?.data));
    Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);
    yield put(RejectBookingFailure(error?.response ? error.response : error));
  }
}

export function* startTripWithOtpSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'driver/start-trip',
      action.payload,
      header,
    );
    yield put(startTripWithOtpSuccess(response.data?.data));
    Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);
    Toast(error?.response.data.message);
    yield put(
      startTripWithOtpFailure(error?.response ? error.response : error),
    );
  }
}

export function* completeTripSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'driver/trip-completed',
      action.payload,
      header,
    );
    yield put(completeTripSuccess(response.data?.data));
    yield put(AcceptBookingSuccess({}));
    Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);
    Toast(error?.response.data.message);
    yield put(completeTripFailure(error?.response ? error.response : error));
  }
}

export function* cancelTripSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'driver/cancel-booking',
      action.payload,
      header,
    );
    yield put(cancelTripSuccess(response.data?.data));
    Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);
    Toast(error?.response.data.message);
    yield put(cancelTripFailure(error?.response ? error.response : error));
  }
}

export function* reachedLocationSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'driver/trip-reached',
      action.payload,
      header,
    );
    // console.log('260', response?.data?.message);
    // yield put(reachedLocationSuccess(response?.data?.data));
    yield put(reachedLocationSuccess(response));
    // Toast(response?.data?.message);
  } catch (error) {
    console.log(error?.response);
    Toast(error?.response.data.message);
    yield put(reachedLocationFailure(error?.response ? error.response : error));
  }
}

export function* reachedMultiLocationSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'driver/trip-reached',
      action.payload,
      header,
    );
    yield put(reachedMultiLocationSuccess(response.data?.data));
    // Toast(response.data.message);
    Toast('1st Destination Reached');
  } catch (error) {
    console.log(error?.response);
    Toast(error?.response.data.message);
    yield put(
      reachedMultiLocationFailure(error?.response ? error.response : error),
    );
  }
}

export function* submitRatingSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'driver/create-review',
      action.payload,
      header,
    );
    yield put(submitRatingSuccess(response.data?.data));
    goBack();
    // Toast(response.data.message);
    // Toast("1st Destination Reached");
  } catch (error) {
    console.log(error?.response);
    Toast(error?.response.data.message);
    yield put(submitRatingFailure(error?.response ? error.response : error));
  }
}

export function* submitWithdrawSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'driver/withdraw-request',
      action.payload,
      header,
    );
    yield put(submitWithdrawSuccess(response.data?.data));
    Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);
    Toast(error?.response.data.message);
    yield put(submitWithdrawFailure(error?.response ? error.response : error));
  }
}

export function* confirmArrivalSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'driver/arrived-user-loc',
      action.payload,
      header,
    );
    console.log('364', response);
    yield put(confirmArrivalSuccess(response.data?.data));
    Toast(response.data.message);
  } catch (error) {
    // console.log(error?.response);
    Toast(error?.response.data.message);
    yield put(confirmArrivalFailure(error?.response ? error.response : error));
  }
}

export function* tripHistoryDetailsSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'driver/trip-history-details',
      action.payload,
      header,
    );
    yield put(tripHistoryDetailsSuccess(response.data?.data));
    Toast(response.data.message);
    navigate('TripDetails');
  } catch (error) {
    console.log(error?.response);
    Toast(error?.response.data.message);
    yield put(
      tripHistoryDetailsFailure(error?.response ? error.response : error),
    );
  }
}

export function* sendNotificationSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'message/add-message-deiver-customer',
      action.payload,
      header,
    );
    yield put(sendNotificationSuccess(response.data?.data));
  } catch (error) {
    console.log(error?.response);
    // Toast(error?.response.data.message);
    yield put(
      sendNotificationFailure(error?.response ? error.response : error),
    );
  }
}

export function* getOngoingTripSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(getApi, 'driver/ongoing-trip', header);

    yield put(getOngoingTripSuccess(response.data?.data));
    // Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(getOngoingTripFailure(error?.response ? error.response : error));
  }
}

export function* getTripHistorySaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'driver/trip-history',
      action.payload,
      header,
    );

    yield put(getTripHistorySuccess(response.data?.data));
    // Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(getTripHistoryFailure(error?.response ? error.response : error));
  }
}

export function* getAllTransactionListSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(getApi, 'driver/get-wallet', header);

    yield put(getAllTransactionListSuccess(response?.data?.data));
    // Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(
      getAllTransactionListFailure(error?.response ? error.response : error),
    );
  }
}

export function* getTransactionListSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    // let response = yield call(getApi, 'driver/get-wallet', header);
    let response = yield call(
      postApi,
      'driver/get-wallet-online-cash',
      action.payload,
      header,
    );
    console.log('457', response);
    yield put(getTransactionListSuccess(response?.data?.data));
    // Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(
      getTransactionListFailure(error?.response ? error.response : error),
    );
  }
}

export function* showBookingListSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(getApi, 'driver/fetch-booking-list', header);

    yield put(showBookingListSuccess(response.data?.data));
    if (response.data?.data?.length > 0) {
      navigate('Home');
      yield put(OnOffBookingModal(true));
    }
    // console.log('444', response);
    // Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(showBookingListFailure(error?.response ? error.response : error));
  }
}

export function* checkPrevDataSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(getApi, 'driver/fetch-preview-data', header);

    yield put(checkPrevDataSuccess(response?.data?.data));
    console.log('555', response);
    // if (response.data?.data?.length > 0) {
    //   navigate('Home');
    //   yield put(OnOffBookingModal(true));
    // }
    // console.log('444', response);
    // Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(checkPrevDataFailure(error?.response ? error.response : error));
  }
}

const watchFunction = [
  (function* () {
    yield takeLatest('Booking/ActiveDeactiveRequest', ActiveDeactiveSaga);
  })(),
  (function* () {
    yield takeLatest('Booking/AcceptBookingRequest', AcceptBookingSaga);
  })(),
  (function* () {
    yield takeLatest('Booking/RejectBookingRequest', RejectBookingSaga);
  })(),
  (function* () {
    yield takeLatest('Booking/startTripWithOtpRequest', startTripWithOtpSaga);
  })(),
  (function* () {
    yield takeLatest('Booking/completeTripRequest', completeTripSaga);
  })(),
  (function* () {
    yield takeLatest('Booking/cancelTripRequest', cancelTripSaga);
  })(),
  (function* () {
    yield takeLatest('Booking/reachedLocationRequest', reachedLocationSaga);
  })(),
  (function* () {
    yield takeLatest(
      'Booking/reachedMultiLocationRequest',
      reachedMultiLocationSaga,
    );
  })(),
  (function* () {
    yield takeLatest('Booking/getOngoingTripRequest', getOngoingTripSaga);
  })(),
  (function* () {
    yield takeLatest('Booking/submitRatingRequest', submitRatingSaga);
  })(),
  (function* () {
    yield takeLatest('Booking/submitWithdrawRequest', submitWithdrawSaga);
  })(),
  (function* () {
    yield takeLatest('Booking/updateCurrentlocRequest', updateCurrentlocSaga);
  })(),
  (function* () {
    yield takeLatest('Booking/getTripHistoryRequest', getTripHistorySaga);
  })(),
  (function* () {
    yield takeLatest(
      'Booking/getTransactionListRequest',
      getTransactionListSaga,
    );
  })(),
  (function* () {
    yield takeLatest(
      'Booking/getAllTransactionListRequest',
      getAllTransactionListSaga,
    );
  })(),
  (function* () {
    yield takeLatest(
      'Booking/tripHistoryDetailsRequest',
      tripHistoryDetailsSaga,
    );
  })(),
  (function* () {
    yield takeLatest('Booking/showBookingListRequest', showBookingListSaga);
  })(),
  (function* () {
    yield takeLatest('Booking/checkPrevDataRequest', checkPrevDataSaga);
  })(),
  (function* () {
    yield takeLatest('Booking/sendNotificationRequest', sendNotificationSaga);
  })(),
  (function* () {
    yield takeLatest('Booking/confirmArrivalRequest', confirmArrivalSaga);
  })(),
];

export default watchFunction;
