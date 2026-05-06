/**
 * @format
 */


import 'react-native-gesture-handler';

import {AppRegistry, LogBox} from 'react-native';
import App from './App';
import {name as appName} from './app.json';
import {Provider} from 'react-redux';
import store from './src/redux/store';
import messaging from '@react-native-firebase/messaging';
import Sound from 'react-native-sound';

const playCustomSound = () => {
  // Load the sound file
  const sound = new Sound('tone_android.mp3', Sound.MAIN_BUNDLE, error => {
    if (error) {
      console.log('Failed to load the sound', error);
      return;
    }
    // Play the sound
    sound.play(success => {
      if (success) {
        console.log('Sound played successfully');
      } else {
        console.log('Sound playback failed');
      }
    });
  });
};

// New Booking Have Arrived
// Your Ride has been canceled

messaging().setBackgroundMessageHandler(async remoteMessage => {
  console.log('Message handled in the background!', remoteMessage);
  if (
    JSON.parse(remoteMessage?.notification?.body) == 'New Booking Have Arrived'
  ) {
    playCustomSound();
  }
});

messaging().getInitialNotification(async remoteMessage => {
  console.log('Message handled in the kill!', remoteMessage);
  if (
    JSON.parse(remoteMessage?.notification?.body) == 'New Booking Have Arrived'
  ) {
    playCustomSound();
  }
});

const OrbitCabDriver = () => {
  return (
    <Provider store={store}>
      <App />
    </Provider>
  );
};
AppRegistry.registerComponent(appName, () => OrbitCabDriver);
