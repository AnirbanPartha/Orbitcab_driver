import {io} from 'socket.io-client';
import constants from './src/utils/helpers/constants';
const socket = io.connect(constants?.SOCKET_URL, {
  query: {
    userType: 'driver',
    customerId: constants?.userId,
  },
});
export default socket;
