import {
  Alert,
  LogBox,
  StatusBar,
  StyleSheet,
  Text,
  View,
  PermissionsAndroid,
  Platform,
  Dimensions,
  TouchableOpacity,
  Image,
  FlatList,
  AppState,
  Linking,
} from 'react-native';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import StackNav from './src/navigators/StackNav';
import { COLORS, FONTS, IMAGES } from './src/themes/Themes';
import { useDispatch, useSelector } from 'react-redux';
import {
  setFCMtokenSuccess,
  tokenFailure,
  tokenRequest,
} from './src/redux/reducer/AuthReducer';
import messaging from '@react-native-firebase/messaging';
import Modal from 'react-native-modal';
import normalize from './src/utils/helpers/normalize';
import IsInternetConnected from './src/utils/helpers/IsInternetConnected';
import Toast from './src/utils/helpers/Toast';
import {
  AcceptBookingRequest,
  OnCancelTrip,
  RejectBookingRequest,
  showBookingListRequest,
} from './src/redux/reducer/BookingReducer';
import notifee, {
  AndroidImportance,
  EventType,
  AndroidColor,
  AndroidStyle,
} from '@notifee/react-native';
import { OnOffBookingModal } from './src/redux/reducer/ProfileReducer';
import { io } from 'socket.io-client';
import Sound from 'react-native-sound';
import { checkVersion } from 'react-native-check-version';
import VersionCheck from 'react-native-version-check';
LogBox.ignoreLogs(['Warning: ...']);
LogBox.ignoreAllLogs();
var status = '';

const App = () => {
  const soundRef = useRef(null); // Create a ref to hold the Sound instance
  const dispatch = useDispatch();
  const appState = useRef(AppState.currentState);
  const [url, setUrl] = useState('');
  const [visible, setVisible] = useState(false);
  const screenHeight = Dimensions.get('screen').height;
  const windowHeight = Dimensions.get('window').height;
  const navbarHeight = screenHeight - windowHeight + StatusBar.currentHeight;
  const OsVer = Platform.constants['Release'];

  const customstyle =
    OsVer < 15
      ? {
          flex: 1,
        }
      : {
          flex: 1,
          paddingTop: StatusBar.currentHeight,
          paddingBottom: navbarHeight,
        };

  const BookingReducer = useSelector(state => state.BookingReducer);
  const { OnOffBookingModalRes } = useSelector(state => state.ProfileReducer);
  const [show, setShow] = useState(false);
  const [data, setData] = useState({});
  const [arr, setArr] = useState([]);

  const playCustomSound = () => {
    // Load the sound file
    soundRef.current = new Sound(
      'tone_android.mp3',
      Sound.MAIN_BUNDLE,
      error => {
        if (error) {
          console.log('Failed to load the sound', error);
          return;
        }
        // Play the sound
        soundRef.current.play(success => {
          if (success) {
            console.log('Sound played successfully');
          } else {
            console.log('Sound playback failed');
          }
        });
      },
    );
  };

  const stopSound = () => {
    console.log('85');
    if (soundRef.current) {
      console.log('86');
      soundRef.current.stop(success => {
        if (success) {
          console.log('Sound stopped successfully');
        } else {
          console.log('Failed to stop sound');
        }
      });
    }
  };

  const onAcceptBookingPress = id => {
    // setShow(false);
    stopSound();
    dispatch(OnOffBookingModal(false));

    IsInternetConnected()
      .then(() => {
        dispatch(
          AcceptBookingRequest({
            uuid: id,
            is_accepted: 2,
          }),
        );
      })
      .catch(() => {
        Toast('Network connection problem');
      });
  };

  const onDeclineBookingPress = id => {
    stopSound();
    IsInternetConnected()
      .then(() => {
        dispatch(
          RejectBookingRequest({
            uuid: id,
            is_accepted: 3,
          }),
        );
      })
      .catch(() => {
        Toast('Network connection problem');
      });
  };

  const getFCMToken = async () => {
    let token = await messaging().getToken();
    dispatch(setFCMtokenSuccess(token));
    console.log('first', token);
  };

  const removeItemByIndex = index => {
    const newArray = [...arr?.slice(0, index), ...arr?.slice(index + 1)];
    setArr(newArray);
  };

  async function GetCurrentLocation() {
    try {
      // console.log('123 calling');
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      );
      // console.log('granted======>', PermissionsAndroid.RESULTS.GRANTED);
      if (granted == PermissionsAndroid.RESULTS.GRANTED) {
      } else {
        console.log('Hello');
        // locAccess()
        Toast('Location Permission Denied!');
      }
      //setLoading(false);
      //setHasLocationPermission(false);
      //}
    } catch (err) {
      //setLoading(false);
      console.log('error permission lovcatopn 99', err);
    }
  }

  const requestUserPermission = async () => {
    try {
      if (Platform.OS == 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
        );
        console.log('android', granted);
        GetCurrentLocation();
      } else {
        const authStatus = await messaging().requestPermission();
        const enabled =
          authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
          authStatus === messaging.AuthorizationStatus.PROVISIONAL;
        console.log('ios', enabled);
        GetCurrentLocation();
      }
    } catch (error) {
      console.log('Catch: ', err);
      GetCurrentLocation();
    }
  };

  async function onDisplayNotification(data) {
    // Request permissions (required for iOS)
    dispatch(OnCancelTrip(data?.notification.body));
    //   Create a channel (required for Android)
    const channelId = await notifee.createChannel({
      id: 'important',
      name: 'Important Notifications',
      importance: AndroidImportance.HIGH,
    });

    // Display a notification
    await notifee.displayNotification({
      title: data?.notification.title,
      body: data?.notification.body,
      data: data.data,
      android: {
        channelId,
        importance: AndroidImportance.HIGH,
        groupSummary: true,
      },
    });
  }

  async function onDisplayNotificationChat(data) {
    // Request permissions (required for iOS)

    //   Create a channel (required for Android)
    const channelId = await notifee.createChannel({
      id: 'important',
      name: 'Important Notifications',
      importance: AndroidImportance.HIGH,
    });

    // Display a notification
    await notifee.displayNotification({
      title: data?.notification.title,
      body: data?.notification.body,
      data: data.data,
      android: {
        channelId,
        importance: AndroidImportance.HIGH,
        groupSummary: true,
      },
    });
  }

  if (status == '' || BookingReducer.status != status) {
    switch (BookingReducer.status) {
      case 'Booking/AcceptBookingRequest':
        status = BookingReducer.status;
        break;
      case 'Booking/AcceptBookingSuccess':
        status = BookingReducer.status;
        // setShow(false);
        dispatch(OnOffBookingModal(false));
        break;
      case 'Booking/AcceptBookingFailure':
        status = BookingReducer.status;
        break;
    }
  }

  const checkAppVersion = async () => {
    const currentVersion = await checkVersion();
    const myVersion = await VersionCheck.getCurrentVersion();
    console.log('154 Got version info:', currentVersion);

    if (currentVersion?.version > myVersion) {
      setVisible(true);
      setUrl(currentVersion?.url);
    } else {
      console.log('checkAppVersion else', currentVersion?.version);
      setVisible(false);
    }
  };

  useEffect(() => {
    getFCMToken();
    requestUserPermission();
    checkAppVersion();
  }, []);

  // useEffect(()=>{
  //   let socket = io('http://3.109.115.146:3000', {
  //     query: {
  //       userType: 'customer',
  //       customerId: 210,
  //     },
  //   });
  //   console.log('ANIRBAN CHATTERJEE: ', socket);
  // },[])

  // const playCustomSound = () => {
  //   // Load the sound file
  //   const sound = new Sound('tone_android.mp3', Sound.MAIN_BUNDLE, error => {
  //     if (error) {
  //       console.log('Failed to load the sound', error);
  //       return;
  //     }
  //     // Play the sound
  //     sound.play(success => {
  //       if (success) {
  //         console.log('Sound played successfully');
  //       } else {
  //         console.log('Sound playback failed');
  //       }
  //     });
  //   });
  // };

  useEffect(() => {
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      console.log('124', remoteMessage);
      console.log('177', JSON.parse(remoteMessage?.notification?.body));
      JSON.parse(remoteMessage?.notification?.body) ==
      'Your Ride Has Been Canceled'
        ? (onDisplayNotification(remoteMessage), stopSound())
        : JSON.parse(remoteMessage?.data?.data) == 'Chat Notifaction'
        ? onDisplayNotificationChat(remoteMessage)
        : JSON.parse(remoteMessage?.notification?.body) ==
          'New Booking Have Arrived'
        ? (dispatch(showBookingListRequest()), playCustomSound())
        : JSON.parse(remoteMessage?.notification?.body) ==
          'Ride Has Been Canceled'
        ? (dispatch(showBookingListRequest()), stopSound())
        : console.log('sample');
      //setShow(true);
    });

    return unsubscribe;
  }, []);

  useMemo(() => {
    setArr(BookingReducer?.showBookingListRes);
  }, [BookingReducer?.showBookingListRes]);

  useEffect(() => {
    if (arr?.length < 1) {
      dispatch(OnOffBookingModal(false));
    }
  }, [arr]);

  return (
    <View style={customstyle}>
      <StatusBar
        backgroundColor={'transparent'}
        barStyle={'dark-content'}
        translucent
      />

      <Modal
        // isVisible={show}
        isVisible={OnOffBookingModalRes}
        backdropTransitionOutTiming={0}
        backdropOpacity={0}
        style={{ margin: 0 }}
      >
        <View
          style={{
            position: 'absolute',
            top: 0,
            width: Dimensions.get('window').width,
            paddingTop:
              Platform.OS == 'ios'
                ? normalize(20)
                : StatusBar.currentHeight + normalize(5),
          }}
        >
          <FlatList
            data={arr}
            renderItem={({ item, index }) => {
              return (
                <View style={styles.NotificationCon}>
                  <View style={styles.Container}>
                    <Image
                      style={styles.profilePic}
                      source={{ uri: item?.profile_picture }}
                    />
                    <View style={{ width: '80%' }}>
                      <Text numberOfLines={1} style={styles.txtMB}>
                        {item?.is_guest == 1 ? item?.name : item?.user}
                      </Text>
                      <Text numberOfLines={3} style={styles.txtMB}>
                        From :{' '}
                        <Text style={styles.txtRB9}>
                          {' '}
                          {item?.from_address?.address}
                        </Text>
                      </Text>

                      {item?.to_address?.map((e, i) => (
                        <Text numberOfLines={3} style={styles.txtMB}>
                          To :{''}
                          <Text style={styles.txtRB9}> {e?.address}</Text>
                        </Text>
                      ))}

                      <Text style={styles.timeTxt}>
                        Fare : ₹ {item?.price} {'\n'}
                        <Text style={{ fontSize: normalize(16) }}>
                          ( {Number(Number(item?.distance) / 1000)?.toFixed(2)}{' '}
                          km
                          <Text style={{ fontSize: normalize(12) }}>
                            {' '}
                            ≈ {item?.duration}
                          </Text>
                          )
                        </Text>
                      </Text>
                    </View>
                  </View>

                  <View style={styles.faj}>
                    <TouchableOpacity
                      onPress={() => onAcceptBookingPress(item?.uuid)}
                      style={{
                        ...styles.btn,
                        backgroundColor: '#11CD56',
                      }}
                    >
                      <Text style={styles.txtMW10}>Accept</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      onPress={() => {
                        removeItemByIndex(index);
                        onDeclineBookingPress(item?.uuid);
                      }}
                      style={{
                        ...styles.btn,
                        backgroundColor: COLORS.red,
                      }}
                    >
                      <Text style={styles.txtMW10}>Decline</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            }}
          />
        </View>
      </Modal>
      <StackNav />

      <Modal
        isVisible={visible}
        backdropColor={COLORS.black}
        backdropOpacity={0.7}
        animationIn={'slideInUp'}
        animationOut={'slideOutDown'}
        animationInTiming={500}
        animationOutTiming={500}
        backdropTransitionOutTiming={0}
        onBackdropPress={() => {
          // setVisible(false);
        }}
        onBackButtonPress={() => {
          // setVisible(false);
        }}
        style={{
          margin: 0,
          width: '100%',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <View
          style={{
            padding: normalize(15),
            backgroundColor: COLORS.white,
            width: '90%',
            borderRadius: normalize(12),
          }}
        >
          <Text
            style={{
              fontFamily: FONTS.SemiBold,
              fontSize: normalize(15),
              color: '#337596',
            }}
          >
            Update Required
          </Text>
          <Text
            style={{
              fontFamily: FONTS.Regular,
              fontSize: normalize(13),
              color: COLORS.black,
              marginTop: normalize(8),
            }}
          >
            A new version of the app is available. Please update to continue
            using the app.
          </Text>
          <TouchableOpacity
            style={{ marginTop: normalize(24), alignSelf: 'flex-end' }}
            onPress={() => Linking.openURL(url)}
          >
            <Text
              style={{
                fontFamily: FONTS.SemiBold,
                fontSize: normalize(14),
                color: COLORS.sky,
              }}
            >
              Update Now
            </Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  faj: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  NotificationCon: {
    padding: normalize(12),
    backgroundColor: COLORS.white,
    borderRadius: normalize(16),
    width: '98%',
    marginBottom: normalize(10),
    borderWidth: normalize(1),
    borderColor: '#11CD56',
    alignSelf: 'center',
    // flexDirection: 'row',
    // alignItems: 'center',
    // justifyContent: 'space-between',
  },
  Container: { flexDirection: 'row', width: '100%' },
  profilePic: {
    height: normalize(42),
    width: normalize(42),
    resizeMode: 'contain',
    marginRight: normalize(10),
    borderRadius: 100,
    borderWidth: normalize(2),
    borderColor: COLORS.white,
  },
  txtMW10: {
    fontFamily: FONTS.Medium,
    color: COLORS.white,
    fontSize: normalize(10),
  },
  btn: {
    paddingVertical: normalize(7),
    paddingHorizontal: normalize(20),
    borderRadius: normalize(5),
    width: '48%',
    alignItems: 'center',
  },
  timeTxt: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(20),
    color: '#242E42',
    marginTop: normalize(2),
  },
  txtRB9: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: '#4B4B4B',
  },
  txtMB: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(16),
    color: COLORS.black,
    marginBottom: normalize(8),
  },
});

//  "react-native-sound": "^0.11.2",
//  "react-native-keyboard-controller": "^1.17.1",
//  "react-native-reanimated": "^3.17.5",
//  "react-native-gifted-chat": "^2.6.5",
