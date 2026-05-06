import {call, put, select, takeLatest} from 'redux-saga/effects';
import {
  changePasswordFailure,
  changePasswordSuccess,
  cityListFailure,
  cityListSuccess,
  deleteNotificationsFailure,
  deleteNotificationsSuccess,
  deleteVehiclesFailure,
  deleteVehiclesSuccess,
  disputesListFailure,
  disputesListSuccess,
  freeCallFailure,
  freeCallSuccess,
  getBankDetailsFailure,
  getBankDetailsSuccess,
  getCancleReasonFailure,
  getCancleReasonSuccess,
  getLanguagesFailure,
  getLanguagesSuccess,
  getNotificationsFailure,
  getNotificationsSuccess,
  getPagesFailure,
  getPagesSuccess,
  getUserDetailFailure,
  getUserDetailRequest,
  getUserDetailSuccess,
  getVDetailsFailure,
  getVDetailsSuccess,
  getVehicleBrandFailure,
  getVehicleBrandSuccess,
  getVehicleTypeFailure,
  getVehicleTypeSuccess,
  getVehiclesFailure,
  getVehiclesSuccess,
  myVehicleListFailure,
  myVehicleListSuccess,
  readNotificationsFailure,
  readNotificationsSuccess,
  sendUpdateFailure,
  sendUpdateSuccess,
  setAsPrimaryFailure,
  setAsPrimarySuccess,
  setLanguagesFailure,
  setLanguagesSuccess,
  sosListingFailure,
  sosListingSuccess,
  submitDisputesFailure,
  submitDisputesSuccess,
  tabUpdateFailure,
  tabUpdateSuccess,
  updateBankDetailsFailure,
  updateBankDetailsSuccess,
  updateLicenceCityFailure,
  updateLicenceCitySuccess,
  updateProfileFailure,
  updateProfileSuccess,
  updateVehiclesFailure,
  updateVehiclesSuccess,
  updateVimageFailure,
  updateVimageSuccess,
  uploadDocFailure,
  uploadDocSuccess,
} from '../redux/reducer/ProfileReducer';
import {getApi, postApi} from '../utils/helpers/ApiRequest';
import {goBack, navigate} from '../utils/helpers/RootNaivgation';
import Toast from '../utils/helpers/Toast';
import _ from 'lodash';
import store from '../redux/store';
import {tokenExpiry} from './AuthSaga';
import constants from '../utils/helpers/constants';
const getItems = state => state.AuthReducer;

export function* sosListingSaga() {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    // token: items.token,
  };
  try {
    let response = yield call(getApi, '/sos-listing', header);
    console.log('64', response?.data?.data);
    yield put(sosListingSuccess(response?.data?.data));
  } catch (error) {
    console.log(error?.response);
    yield put(sosListingFailure(error?.response ? error.response : error));
  }
}

export function* getUserDetailSaga() {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };
  try {
    let response = yield call(getApi, 'driver/get-profile', header);
    // console.log('95', response?.data?.data?.uuid);
    yield put(getUserDetailSuccess(response?.data?.data));
  } catch (error) {
    console.log(error?.response);
    yield put(getUserDetailFailure(error?.response ? error.response : error));
    if (error?.response?.status == 401) {
      yield call(tokenExpiry);
    } else if (error?.response?.status == 500) {
      yield call(tokenExpiry);
    } else {
      Toast('Something went wrong');
    }
  }
}

export function* updateProfileSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'multipart/form-data',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'driver/update-profile',
      action.payload,
      header,
    );

    yield put(updateProfileSuccess(response.data?.data));
    store.dispatch(getUserDetailRequest());
    goBack();
    Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(updateProfileFailure(error?.response ? error.response : error));
  }
}

export function* vehicleUpdateSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'multipart/form-data',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'driver/send-vehicle-update-request',
      action.payload,
      header,
    );

    yield put(vehicleUpdateSuccess(response.data?.data));
    Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(vehicleUpdateFailure(error?.response ? error.response : error));
  }
}

export function* changePasswordSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'change-password',
      action.payload,
      header,
    );

    yield put(changePasswordSuccess(response.data?.data));
    goBack();
    Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);
    Toast(error?.response.data.message);

    yield put(changePasswordFailure(error?.response ? error.response : error));
  }
}

export function* updateBankDetailsSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'driver/bank-account',
      action.payload,
      header,
    );

    yield put(updateBankDetailsSuccess(response.data?.data));
    goBack();
    Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(
      updateBankDetailsFailure(error?.response ? error.response : error),
    );
  }
}

export function* getBankDetailsSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(getApi, 'driver/bank-account', header);

    yield put(getBankDetailsSuccess(response.data?.data));
    // Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);
    yield put(getBankDetailsFailure(error?.response ? error.response : error));
  }
}

export function* uploadDocSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'multipart/form-data',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'driver/upload-document',
      action.payload,
      header,
    );

    yield put(uploadDocSuccess(response.data?.data));
    goBack();
    Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(uploadDocFailure(error?.response ? error.response : error));
  }
}

export function* updateVimageSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'multipart/form-data',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'driver/upload-vehicle-document',
      action.payload,
      header,
    );

    yield put(updateVimageSuccess(response.data?.data));
    goBack();
    Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(updateVimageFailure(error?.response ? error.response : error));
  }
}

export function* cityListSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(postApi, 'get-city', action.payload, header);

    yield put(cityListSuccess(response.data?.data));
    // Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(cityListFailure(error?.response ? error.response : error));
  }
}

export function* updateLicenceCitySaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'multipart/form-data',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'driver/update-licence-city',
      action.payload,
      header,
    );

    yield put(updateLicenceCitySuccess(response.data?.data));
    goBack();
    Toast(response.data.message);
  } catch (error) {
    Toast(error?.response?.data?.message);
    console.log(error?.response?.data?.message);

    yield put(
      updateLicenceCityFailure(error?.response ? error.response : error),
    );
  }
}

export function* updateVehiclesSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'multipart/form-data',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'driver/update-vehicles',
      action.payload,
      header,
    );

    yield put(updateVehiclesSuccess(response.data?.data));
    goBack();
    Toast(response.data.message);
  } catch (error) {
    Toast(error?.response?.data?.message);
    console.log(error?.response?.data?.message);

    yield put(updateVehiclesFailure(error?.response ? error.response : error));
  }
}

export function* deleteVehiclesSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'multipart/form-data',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'driver/delete-vehicle',
      action.payload,
      header,
    );

    yield put(deleteVehiclesSuccess(response.data?.data?.vehicles));
    // goBack();
    Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(deleteVehiclesFailure(error?.response ? error.response : error));
  }
}

export function* getVehiclesSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(getApi, 'driver/get-vehicles', header);

    yield put(getVehiclesSuccess(response.data?.data));
    console.log('258', response.data?.data);
    // Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(getVehiclesFailure(error?.response ? error.response : error));
  }
}

export function* getLanguagesSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(getApi, 'get-languages', header);

    yield put(getLanguagesSuccess(response.data?.data));
    // Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(getLanguagesFailure(error?.response ? error.response : error));
  }
}

export function* getCancleReasonSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(getApi, 'driver/get-reason', header);

    yield put(getCancleReasonSuccess(response.data?.data));
    // Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(getCancleReasonFailure(error?.response ? error.response : error));
  }
}

export function* getPagesSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    // token: items.token,
  };

  try {
    let response = yield call(postApi, 'get-page', action.payload, header);

    yield put(getPagesSuccess(response.data?.data));
    console.log('258', response.data?.data);
    // Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(getPagesFailure(error?.response ? error.response : error));
  }
}

export function* setLanguagesSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'change-language',
      action.payload,
      header,
    );

    yield put(setLanguagesSuccess(response.data?.data));
    console.log('258', response.data?.data);
    goBack();
    Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(setLanguagesFailure(error?.response ? error.response : error));
  }
}

export function* getNotificationsSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(getApi, 'notifications', header);

    yield put(getNotificationsSuccess(response.data?.data));
    // Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(
      getNotificationsFailure(error?.response ? error.response : error),
    );
  }
}

export function* readNotificationsSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(getApi, 'read-notifications', header);

    yield put(readNotificationsSuccess(response.data?.data));
    // Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(
      readNotificationsFailure(error?.response ? error.response : error),
    );
  }
}

export function* deleteNotificationsSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'delete-notification',
      action.payload,
      header,
    );

    yield put(deleteNotificationsSuccess(response.data?.data));
    console.log('258', response.data?.data);
    // goBack();
    Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(
      deleteNotificationsFailure(error?.response ? error.response : error),
    );
  }
}

export function* submitDisputesSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'add-raise-disputes',
      action.payload,
      header,
    );

    yield put(submitDisputesSuccess(response.data?.data));
    console.log('444', response.data?.data);
    // goBack();
    Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(submitDisputesFailure(error?.response ? error.response : error));
  }
}

export function* tabUpdateSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'driver/page-no-update',
      action.payload,
      header,
    );

    yield put(tabUpdateSuccess(response.data?.data));
    // console.log('444', response.data?.data);
    // goBack();
    // Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(tabUpdateFailure(error?.response ? error.response : error));
  }
}

export function* setAsPrimarySaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'driver/set-primary-vehicle',
      action.payload,
      header,
    );

    yield put(setAsPrimarySuccess(response.data?.data));
    // console.log('444', response.data?.data);
    // goBack();
    Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(setAsPrimaryFailure(error?.response ? error.response : error));
  }
}

export function* getVDetailsSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'driver/edit-vehicles',
      action.payload,
      header,
    );

    yield put(getVDetailsSuccess(response.data?.data));
    // console.log('444', response.data?.data);
    // goBack();
    navigate('AddVehicle', {isUpdate: 1});
    // Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(getVDetailsFailure(error?.response ? error.response : error));
  }
}

export function* sendUpdateSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'driver/update-profile-request',
      action.payload,
      header,
    );

    yield put(sendUpdateSuccess(response.data?.data));
    // console.log('444', response.data?.data);
    goBack();
    // navigate('AddVehicle', true);
    // Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(sendUpdateFailure(error?.response ? error.response : error));
  }
}

export function* getVehicleBrandSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(
      postApi,
      'driver/get-model-list',
      action.payload,
      header,
    );

    yield put(getVehicleBrandSuccess(response.data?.data));
  } catch (error) {
    console.log(error?.response);

    yield put(getVehicleBrandFailure(error?.response ? error.response : error));
  }
}

export function* disputesListSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(getApi, 'list-raise-disputes', header);

    yield put(disputesListSuccess(response.data?.data));
    console.log('258', response);
    // goBack();
    Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(disputesListFailure(error?.response ? error.response : error));
  }
}

export function* getVehicleTypeSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    // let response = yield call(getApi, 'get-vechile-types', header);
    let response = yield call(
      postApi,
      'driver/get-vehicles-type-brand-list',
      action.payload,
      header,
    );

    yield put(getVehicleTypeSuccess(response.data?.data));
    console.log('258', response.data?.data);
    // goBack();
    // Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(getVehicleTypeFailure(error?.response ? error.response : error));
  }
}

export function* myVehicleListSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(getApi, 'driver/list-vehicles', header);

    yield put(myVehicleListSuccess(response.data?.data));
    // console.log('258', response.data?.data);
    // goBack();
    // Toast(response.data.message);
  } catch (error) {
    console.log(error?.response);

    yield put(myVehicleListFailure(error?.response ? error.response : error));
  }
}

export function* freeCallRequestSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };
  try {
    let response = yield call(postApi, 'free-call', action?.payload, header);
    console.log('REQUIRED URL: ', response);
    // yield call(Linking.openURL, `tel:${action?.payload?.from}`);
    yield put(freeCallSuccess(response));

    // Toast(response?.data?.message);
  } catch (error) {
    console.log(error?.response);

    yield put(freeCallFailure(error?.response ? error.response : error));
  }
}
const watchFunction = [
  (function* () {
    yield takeLatest('Profile/freeCallRequest', freeCallRequestSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/vehicleUpdateRequest', vehicleUpdateSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/getUserDetailRequest', getUserDetailSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/updateProfileRequest', updateProfileSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/updateBankDetailsRequest', updateBankDetailsSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/getBankDetailsRequest', getBankDetailsSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/changePasswordRequest', changePasswordSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/uploadDocRequest', uploadDocSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/updateVimageRequest', updateVimageSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/cityListRequest', cityListSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/updateVehiclesRequest', updateVehiclesSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/deleteVehiclesRequest', deleteVehiclesSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/getVehiclesRequest', getVehiclesSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/getLanguagesRequest', getLanguagesSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/setLanguagesRequest', setLanguagesSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/getPagesRequest', getPagesSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/getNotificationsRequest', getNotificationsSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/readNotificationsRequest', readNotificationsSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/getCancleReasonRequest', getCancleReasonSaga);
  })(),
  (function* () {
    yield takeLatest(
      'Profile/deleteNotificationsRequest',
      deleteNotificationsSaga,
    );
  })(),
  (function* () {
    yield takeLatest('Profile/getVehicleTypeRequest', getVehicleTypeSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/disputesListRequest', disputesListSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/submitDisputesRequest', submitDisputesSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/sosListingRequest', sosListingSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/tabUpdateRequest', tabUpdateSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/myVehicleListRequest', myVehicleListSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/myVehicleListRequest', myVehicleListSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/setAsPrimaryRequest', setAsPrimarySaga);
  })(),
  (function* () {
    yield takeLatest('Profile/getVDetailsRequest', getVDetailsSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/updateLicenceCityRequest', updateLicenceCitySaga);
  })(),
  (function* () {
    yield takeLatest('Profile/sendUpdateRequest', sendUpdateSaga);
  })(),
  (function* () {
    yield takeLatest('Profile/getVehicleBrandRequest', getVehicleBrandSaga);
  })(),
];

export default watchFunction;
