import {all} from 'redux-saga/effects';
import AuthSaga from './AuthSaga';
import ProfileSaga from './ProfileSaga';
import BookingSaga from './BookingSaga';

const combinedSaga = [...AuthSaga, ...ProfileSaga, ...BookingSaga];

export default function* RootSaga() {
  yield all(combinedSaga);
}
