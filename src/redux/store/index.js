import {configureStore} from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import {logger} from 'redux-logger';
import RootSaga from '../../saga/RootSaga';
import AuthReducer from '../reducer/AuthReducer';
import ProfileReducer from '../reducer/ProfileReducer';
import BookingReducer from '../reducer/BookingReducer';

let sagaMiddleware = createSagaMiddleware();
const middleware = [sagaMiddleware, logger];

export default configureStore({
  reducer: {
    AuthReducer: AuthReducer,
    ProfileReducer: ProfileReducer,
    BookingReducer: BookingReducer,
  },
  middleware: () => {
    // WARNING: this means that _none_ of the default middleware are added!
    return [sagaMiddleware, logger];
    // or for TS users, use:
    // return new Tuple(myMiddleware)
  },
});

sagaMiddleware.run(RootSaga);
