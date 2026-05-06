import AsyncStorage from '@react-native-async-storage/async-storage';
import {call, put, select, takeLatest} from 'redux-saga/effects';
import {
  OTPVerifyFailure,
  OTPVerifySuccess,
  checkDocumentFailure,
  checkDocumentSuccess,
  docCheckRequest,
  forgetPasswordFailure,
  forgetPasswordSuccess,
  logOutFailure,
  logOutSuccess,
  loginFailure,
  loginSuccess,
  registrationFailure,
  registrationSuccess,
  resentOtpFailure,
  resentOtpSuccess,
  resetPasswordFailure,
  resetPasswordSuccess,
  tokenFailure,
  tokenSuccess,
} from '../redux/reducer/AuthReducer';
import {getApi, postApi} from '../utils/helpers/ApiRequest';
import constants from '../utils/helpers/constants';
import {navigate} from '../utils/helpers/RootNaivgation';
import Toast from '../utils/helpers/Toast';
const getItems = state => state.AuthReducer;

export function* tokenSaga(action) {
  try {
    let creds = yield call(AsyncStorage.getItem, constants.CREDS);
    let check = yield call(AsyncStorage.getItem, constants.CHECK);

    if (creds != null) {
      yield put(tokenSuccess(JSON.parse(creds)));
      // yield put(docCheckRequest(true));
      yield put(docCheckRequest(JSON.parse(check)));
    } else {
      yield put(tokenSuccess(null));
      yield put(docCheckRequest(false));
    }
  } catch (error) {
    console.log(error);
    yield put(tokenFailure(error));
  }
}

export function* registrationSaga(action) {
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
  };

  try {
    let response = yield call(
      postApi,
      'driver/register',
      action.payload,
      header,
    );
    console.log('response', response);

    if (response.data.status) {
      yield put(registrationSuccess(response?.data?.data));
      yield call(
        AsyncStorage.setItem,
        constants.CREDS,
        JSON.stringify({
          token: response?.data?.data?.token,
        }),
      );
      yield call(
        AsyncStorage.setItem,
        constants.CHECK,
        JSON.stringify(response?.data?.data?.all_documents_submitted),
      );
      yield put(
        tokenSuccess({
          token: response?.data?.data?.token,
        }),
      );
      yield put(docCheckRequest(response?.data?.data?.all_documents_submitted));
      Toast(response?.data?.message);
    }
  } catch (error) {
    if (error?.response?.status == 422) {
      Toast(error?.response?.data?.message);
    } else {
      Toast('Something went wrong');
    }

    yield put(registrationFailure(error?.response ? error?.response : error));
  }
}

export function* loginSaga(action) {
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
  };

  try {
    let response = yield call(postApi, 'driver/login', action.payload, header);
    console.log('response', response);
    if (response.data.status) {
      yield call(
        AsyncStorage.setItem,
        constants.CREDS,
        JSON.stringify({
          token: response?.data?.data?.token,
        }),
      );
      yield call(
        AsyncStorage.setItem,
        constants.CHECK,
        JSON.stringify(response?.data?.data?.all_documents_submitted),
      );
      yield put(
        tokenSuccess({
          token: response?.data?.data?.token,
        }),
      );
      yield put(docCheckRequest(response?.data?.data?.all_documents_submitted));
      Toast('Login Successfully');
    } else {
      Toast(response?.data?.message);
    }

    yield put(loginSuccess(response?.data?.data));
  } catch (error) {
    if (error?.response?.status == 422) {
      Toast(error?.response?.data?.message);
    } else {
      Toast('Something went wrong');
    }

    yield put(loginFailure(error?.response ? error?.response : error));
  }
}

export function* resentOtpSaga(action) {
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
  };

  try {
    let response = yield call(postApi, 'resend-otp', action.payload, header);
    Toast('Your One Time Otp is' + response?.data?.data?.verification_code);
    yield put(resentOtpSuccess(response?.data?.data));
  } catch (error) {
    if (error?.response?.status == 422) {
      Toast(error?.response?.data?.message);
    } else {
      Toast('Something went wrong');
    }
    yield put(resentOtpFailure(error?.response ? error?.response : error));
  }
}

export function* OTPVerifySaga(action) {
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
  };

  try {
    let response = yield call(postApi, 'validate-otp', action.payload, header);
    console.log(response);
    if (response.data.status) {
      yield call(
        AsyncStorage.setItem,
        constants.CREDS,
        JSON.stringify({
          token: response?.data?.data?.user?.token,
        }),
      );
      yield put(
        tokenSuccess({
          token: response?.data?.data?.user?.token,
        }),
      );

      Toast('Login Successfully');
    } else {
      Toast(response?.data?.message);
    }

    yield put(OTPVerifySuccess(response.data));
  } catch (error) {
    console.log('Catch', error);
    if (error?.response?.status == 422) {
      Toast(error.response.message);
    } else if (error?.response?.status == 400) {
      Toast(error?.response?.data?.message);
    } else {
      Toast('Something went wrong');
    }
    yield put(OTPVerifyFailure(error?.response ? error?.response : error));
  }
}

export function* forgetPasswordSaga(action) {
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
  };

  try {
    let response = yield call(
      postApi,
      '/forget-password',
      action.payload,
      header,
    );
    console.log('response', response);
    yield put(forgetPasswordSuccess(response?.data?.data));
    navigate('OtpVerification');
    Toast(response?.data?.message);
  } catch (error) {
    if (error?.response?.status == 422) {
      Toast(error?.response?.data?.message);
    } else {
      Toast('Something went wrong');
    }

    yield put(forgetPasswordFailure(error?.response ? error?.response : error));
  }
}

export function* resetPasswordSaga(action) {
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
  };

  try {
    let response = yield call(
      postApi,
      '/reset-password',
      action.payload,
      header,
    );
    console.log('response', response);
    yield put(resetPasswordSuccess(response?.data?.data));
    navigate('SignIn');
    Toast(response?.data?.message);
  } catch (error) {
    if (error?.response?.status == 422) {
      Toast(error?.response?.data?.message);
    } else {
      Toast('Something went wrong');
    }

    yield put(resetPasswordFailure(error?.response ? error?.response : error));
  }
}

export function* checkDocumentSaga(action) {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };

  try {
    let response = yield call(getApi, 'driver/get-documents', header);
    console.log('response', response);
    yield put(checkDocumentSuccess(response?.data?.data));
    yield call(
      AsyncStorage.setItem,
      constants.CHECK,
      JSON.stringify(response?.data?.data?.all_documents_submitted),
    );
    // yield put(docCheckRequest(response?.data?.data?.all_documents_submitted));
    // Toast(response?.data?.message);
  } catch (error) {
    if (error?.response?.status == 422) {
      Toast(error?.response?.data?.message);
    } else {
      Toast('Something went wrong');
    }

    yield put(checkDocumentFailure(error?.response ? error?.response : error));
  }
}

export function* logoutSaga() {
  const items = yield select(getItems);
  let header = {
    Accept: 'application/json',
    contenttype: 'application/json',
    token: items.token,
  };
  try {
    let response = yield call(postApi, 'logout', {}, header);

    yield call(AsyncStorage.clear);

    yield put(tokenSuccess(null));

    yield put(logOutSuccess(response?.data));
    Toast('logout successfully');
  } catch (error) {
    yield put(logOutFailure(error?.response ? error?.response : error));
    yield call(AsyncStorage.clear);
    yield put(tokenSuccess(null));
    Toast('logout successfully');
  }
}

export function* tokenExpiry() {
  yield call(AsyncStorage.clear);
  yield put(tokenSuccess(null));
  Toast('You have been logged out');
}

const watchFunction = [
  (function* () {
    yield takeLatest('Auth/tokenRequest', tokenSaga);
  })(),
  (function* () {
    yield takeLatest('Auth/registrationRequest', registrationSaga);
  })(),
  (function* () {
    yield takeLatest('Auth/loginRequest', loginSaga);
  })(),
  (function* () {
    yield takeLatest('Auth/OTPVerifyRequest', OTPVerifySaga);
  })(),
  (function* () {
    yield takeLatest('Auth/resentOtpRequest', resentOtpSaga);
  })(),
  (function* () {
    yield takeLatest('Auth/forgetPasswordRequest', forgetPasswordSaga);
  })(),
  (function* () {
    yield takeLatest('Auth/resetPasswordRequest', resetPasswordSaga);
  })(),
  (function* () {
    yield takeLatest('Auth/checkDocumentRequest', checkDocumentSaga);
  })(),
  (function* () {
    yield takeLatest('Auth/logOutRequest', logoutSaga);
  })(),
];

export default watchFunction;
