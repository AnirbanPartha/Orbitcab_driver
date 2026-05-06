import {
  Dimensions,
  FlatList,
  Image,
  ImageBackground,
  Keyboard,
  KeyboardEvent,
  Platform,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  PermissionsAndroid,
  Linking,
  Alert,
  AppState,
} from 'react-native';
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import DraggableBottomSheet from '../../components/DraggableBottomSheet';
import { COLORS, FONTS, ICONS, IMAGES } from '../../themes/Themes';
import normalize from '../../utils/helpers/normalize';
import Modal from 'react-native-modal';
import { AvoidSoftInput } from 'react-native-avoid-softinput';
import { useFocusEffect } from '@react-navigation/native';
import { navigate } from '../../utils/helpers/RootNaivgation';
import TextInputItem from '../../components/TextInputItem';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import LinearGradient from 'react-native-linear-gradient';
import Button from '../../components/Button';
import OTPInput from '../../components/OTPInput';
import { useDispatch, useSelector } from 'react-redux';
import {
  freeCallRequest,
  getCancleReasonRequest,
  getUserDetailRequest,
  sosListingRequest,
  tabUpdateRequest,
} from '../../redux/reducer/ProfileReducer';
import IsInternetConnected from '../../utils/helpers/IsInternetConnected';
import {
  AcceptBookingSuccess,
  ActiveDeactiveRequest,
  OnCancelTrip,
  cancelTripRequest,
  checkPrevDataRequest,
  completeTripRequest,
  confirmArrivalRequest,
  previousDataSuccess,
  reachedLocationRequest,
  reachedMultiLocationRequest,
  showBookingListRequest,
  startTripWithOtpRequest,
  startTripWithOtpSuccess,
  updateCurrentlocRequest,
} from '../../redux/reducer/BookingReducer';
import Toast from '../../utils/helpers/Toast';
import Loader from '../../utils/helpers/Loader';
import MapView, { Marker, MarkerAnimated } from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import Geolocations from 'react-native-geolocation-service';
import MapViewDirections from 'react-native-maps-directions';
import constants from '../../utils/helpers/constants';
import firestore from '@react-native-firebase/firestore';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
var status = '';

const Home = () => {
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();
  const watchId = useRef(null);
  const appState = useRef(AppState.currentState);
  const shouldCheckLocationOnResume = useRef(false);
  const { getUserDetailRes, getCancleReasonRes, isProLoading, sosListingRes } =
    useSelector(e => e.ProfileReducer);
  const {
    bookingLoading,
    AcceptBookingRes,
    startTripWithOtpRes,
    OnCancelTripRes,
    checkPrevDataRes,
    reachedLocationRes,
  } = useSelector(e => e.BookingReducer);
  const BookingReducer = useSelector(state => state.BookingReducer);
  const tabBarHeight = useBottomTabBarHeight();
  const [angle, setAngle] = useState(0);
  const [online, setOnline] = useState(false);
  const [tab, setTab] = useState(0);
  const [pin, setPin] = useState('');
  const [isModalVisible, setModalVisible] = useState(false);
  const [isModalVisible1, setModalVisible1] = useState(false);
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const [reason, setReason] = useState(null);
  const [des, setDes] = useState('');
  const [show, setShow] = useState(false);
  const [destination, setDestination] = useState(false);
  const [trackDir, setTrackDir] = useState(false);
  const [showSos, setShowSos] = useState(false);
  const [btn, setBtn] = useState(0);
  const mapRef = useRef();
  const markerRef = useRef();

  const [latitude, setLatitude] = useState(37.78825);
  const [longitude, setLongitude] = useState(-122.4324);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardVisible(true); // or some other action
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardVisible(false); // or some other action
      },
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  const useKeyboard = () => {
    const [keyboardHeight, setKeyboardHeight] = useState(0);

    useEffect(() => {
      function onKeyboardDidShow(e) {
        // Remove type here if not using TypeScript
        setKeyboardHeight(e.endCoordinates.height);
      }

      function onKeyboardDidHide() {
        setKeyboardHeight(0);
      }

      const showSubscription = Keyboard.addListener(
        'keyboardDidShow',
        onKeyboardDidShow,
      );
      const hideSubscription = Keyboard.addListener(
        'keyboardDidHide',
        onKeyboardDidHide,
      );
      return () => {
        showSubscription.remove();
        hideSubscription.remove();
      };
    }, []);

    return keyboardHeight;
  };

  useMemo(() => {
    if (pin.length > 3) {
      // setTimeout(() => setTab(3), 1000);
      dispatch(
        startTripWithOtpRequest({
          uuid: AcceptBookingRes?.uuid,
          otp: pin,
        }),
      );
    }
  }, [pin]);

  useMemo(() => {
    setOnline(getUserDetailRes?.is_online);
  }, [getUserDetailRes]);

  const keyboardHeight = useKeyboard();
  // console.log('78', keyboardHeight, tab);

  const ToggleStatus = () => {
    setOnline(!online);
    IsInternetConnected()
      .then(() => {
        dispatch(
          ActiveDeactiveRequest({
            is_online: online ? 0 : 1,
            latitude: latitude,
            longitude: longitude,
          }),
        );
        if (!online) {
          dispatch(showBookingListRequest());
        }
      })
      .catch(() => {
        Toast('Network connection problem');
      });
  };

  function locAccess() {
    try {
      if (Platform.OS === 'android') {
        (async function () {
          console.log('Try to call');
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          );
          console.log(
            'Permission Response: ',
            PermissionsAndroid.RESULTS.GRANTED,
            granted,
          );
          if (granted === PermissionsAndroid.RESULTS.GRANTED) {
            getLocation(); // location for android
          } else {
            console.log('Execute here');
          }
        })();
      } else {
        getLocationforIOS(); // location for IOS
      }
    } catch (err) {
      console.log('Catch: ', err);
    }
  }

  function getLocation() {
    Geolocation.getCurrentPosition(
      position => {
        console.log('POSITION: ', position);
        setLatitude(position?.coords?.latitude);
        setLongitude(position?.coords?.longitude);

        dispatch(
          ActiveDeactiveRequest({
            latitude: position?.coords?.latitude,
            longitude: position?.coords?.longitude,
          }),
        );
      },
      error => {
        console.log('Error: ', error);
      },
      {
        enableHighAccuracy: false,
        timeout: 20000,
        maximumAge: 3600000,
      },
    );
  }

  function getLocationforIOS() {
    console.log('Calling here');
    Geolocation.getCurrentPosition(
      position => {
        console.log('POSITION: ', position);

        setLatitude(position?.coords?.latitude);
        setLongitude(position?.coords?.longitude);
      },
      error => {
        console.log(error);
      },
      {
        enableHighAccuracy: false,
        timeout: 15000,
        maximumAge: 3600000,
      },
    );
  }

  // console.log('22222', getUserDetailRes?.vehicle?.image);

  const renderMap = () => {
    return (
      <MapView
        ref={mapRef}
        rotateEnabled={false}
        style={styles.map}
        mapType="terrain"
        followsUserLocation={true}
        focusable
        initialRegion={{
          latitude: latitude ? latitude : 37.78825,
          longitude: longitude ? longitude : -122.4324,
          latitudeDelta: 0.005,
          longitudeDelta: 0.0021,
        }}
      >
        <>
          <Marker.Animated
            ref={markerRef}
            coordinate={{
              latitude: latitude ? latitude : 37.78825,
              longitude: longitude ? longitude : -122.4324,
            }}
            anchor={{ x: 0.5, y: 0.5 }}
            flat={true}
          >
            <Image
              source={
                getUserDetailRes?.vehicle?.image
                  ? { uri: getUserDetailRes?.vehicle?.image }
                  : ICONS.RedPin
              }
              style={{
                transform: [
                  {
                    rotate: getUserDetailRes?.vehicle?.image
                      ? `${angle - 285}deg`
                      : '0 deg',
                  },
                ],
                height: normalize(30),
                width: normalize(30),
                resizeMode: 'contain',
              }}
            />
          </Marker.Animated>

          {tab == 1 || tab == 2 ? (
            <MapViewDirections
              origin={{
                latitude: parseFloat(latitude), //22.5807378, //
                longitude: parseFloat(longitude), //88.4818747, //
              }}
              destination={{
                latitude: Number(AcceptBookingRes?.from_address?.lat), //22.583491, //22.59461799068273 ,//
                longitude: Number(AcceptBookingRes?.from_address?.long),
                //88.473963 ,//88.48181320354342,
              }}
              apikey={constants.GOOGLE_API_KEY}
              strokeWidth={3}
              // strokeColor="#000"
              strokeColor="#1535B4"
            />
          ) : null}

          {tab == 4 ? (
            AcceptBookingRes?.to_address?.length > 1 ? (
              <MapViewDirections
                origin={{
                  latitude: Number(AcceptBookingRes?.from_address?.lat),
                  longitude: Number(AcceptBookingRes?.from_address?.long),
                }}
                waypoints={[
                  {
                    latitude: Number(AcceptBookingRes?.to_address?.[0].lat),
                    longitude: Number(AcceptBookingRes?.to_address?.[0].long),
                  },
                ]}
                destination={{
                  latitude: Number(AcceptBookingRes?.to_address?.[1].lat),
                  longitude: Number(AcceptBookingRes?.to_address?.[1].long),
                }}
                apikey={constants.GOOGLE_API_KEY}
                strokeWidth={3}
                strokeColor="#1535B4"
              />
            ) : (
              <MapViewDirections
                origin={{
                  latitude: Number(AcceptBookingRes?.from_address?.lat),
                  longitude: Number(AcceptBookingRes?.from_address?.long),
                }}
                destination={{
                  latitude: Number(AcceptBookingRes?.to_address?.[0].lat),
                  longitude: Number(AcceptBookingRes?.to_address?.[0].long),
                }}
                apikey={constants.GOOGLE_API_KEY}
                strokeWidth={3}
                strokeColor="#1535B4"
              />
            )
          ) : null}

          {tab == 4 &&
            AcceptBookingRes?.to_address?.map((e, i) => {
              return (
                <Marker
                  key={i}
                  coordinate={{
                    latitude: Number(e?.lat),
                    longitude: Number(e?.long),
                  }}
                  title={'Destination'}
                  // description={'Location given by des'}
                >
                  <Image
                    source={ICONS.RedPin}
                    style={{
                      height: normalize(25),
                      width: normalize(25),
                      resizeMode: 'contain',
                    }}
                  />
                </Marker>
              );
            })}

          {tab == 1 || tab == 2 ? (
            <Marker
              coordinate={{
                latitude: AcceptBookingRes?.from_address?.lat
                  ? Number(AcceptBookingRes?.from_address?.lat)
                  : 37.78825,
                longitude: AcceptBookingRes?.from_address?.long
                  ? Number(AcceptBookingRes?.from_address?.long)
                  : -122.4324,
              }}
              title={'Destination'}
              // description={'Location given by des'}
            >
              <Image
                source={ICONS.GreenDrop}
                style={{
                  height: normalize(25),
                  width: normalize(25),
                  resizeMode: 'contain',
                }}
              />
            </Marker>
          ) : null}
        </>
      </MapView>
    );
  };

  const onCancelPress = () => {
    if (reason == null) {
      Toast('Please Select a Reason');
    } else {
      IsInternetConnected()
        .then(() => {
          dispatch(
            cancelTripRequest({
              uuid: AcceptBookingRes?.uuid,
              status: 6,
              reason_id: reason?.id,
              description: des,
            }),
          );
          setReason(null);
          setDes('');
        })
        .catch(() => {
          Toast('Network connection problem');
        });
    }
  };

  const onReachedPress = (lat, lng) => {
    IsInternetConnected()
      .then(() => {
        dispatch(
          reachedLocationRequest({
            uuid: AcceptBookingRes?.uuid,
            type: 1,
            status: 3,
            to_address: [
              {
                address: 'Address',
                lat: lat,
                long: lng,
              },
            ],
            lat: lat,
            long: lng,
          }),
        );
      })
      .catch(() => {
        Toast('Network connection problem');
      });
  };

  const onMultiReachedPress = (lat, lng) => {
    IsInternetConnected()
      .then(() => {
        dispatch(
          reachedMultiLocationRequest({
            uuid: AcceptBookingRes?.uuid,
            type: 0,
            status: 3,
            to_address: [
              {
                address: 'address',
                lat: lat,
                long: lng,
              },
            ],
            lat: lat,
            long: lng,
          }),
        );
      })
      .catch(() => {
        Toast('Network connection problem');
      });
  };

  const onUpdateTabPress = (count, nmbr) => {
    IsInternetConnected()
      .then(() => {
        dispatch(
          tabUpdateRequest({
            booking_id: AcceptBookingRes?.uuid,
            page_no: count,
            btn_no: nmbr,
          }),
        );
      })
      .catch(() => {
        Toast('Network connection problem');
      });
  };

  if (status == '' || BookingReducer.status != status) {
    switch (BookingReducer.status) {
      case 'Booking/AcceptBookingRequest':
        status = BookingReducer.status;
        break;
      case 'Booking/AcceptBookingSuccess':
        status = BookingReducer.status;
        setTab(1);
        setBtn(0);

        firestore()
          .collection('liveTracking')
          .doc(String(AcceptBookingRes?.booking_id))
          .collection('path')
          .add({
            latitude: parseFloat(latitude),
            longitude: parseFloat(longitude),
            angle: Number(angle),
            createdAt: Date.now(),
          })
          .then(() => {
            console.log('First Location updated!');
          });
        // setDestination(true);
        break;
      case 'Booking/AcceptBookingFailure':
        status = BookingReducer.status;
        break;
    }
  }

  if (status == '' || BookingReducer.status != status) {
    switch (BookingReducer.status) {
      case 'Booking/startTripWithOtpRequest':
        status = BookingReducer.status;
        break;
      case 'Booking/startTripWithOtpSuccess':
        status = BookingReducer.status;
        setTab(4);
        setTrackDir(true);
        setDestination(false);
        setPin('');
        break;
      case 'Booking/startTripWithOtpFailure':
        status = BookingReducer.status;
        break;
    }
  }

  if (status == '' || BookingReducer.status != status) {
    switch (BookingReducer.status) {
      case 'Booking/completeTripRequest':
        status = BookingReducer.status;
        break;
      case 'Booking/completeTripSuccess':
        status = BookingReducer.status;
        setTab(0);
        // setDestination(true);
        navigate('Rating');
        break;
      case 'Booking/completeTripFailure':
        status = BookingReducer.status;
        break;
    }
  }

  if (status == '' || BookingReducer.status != status) {
    switch (BookingReducer.status) {
      case 'Booking/cancelTripRequest':
        status = BookingReducer.status;
        break;
      case 'Booking/cancelTripSuccess':
        status = BookingReducer.status;
        setTab(0);
        setModalVisible1(false);
        setDestination(false);
        break;
      case 'Booking/cancelTripFailure':
        status = BookingReducer.status;
        break;
    }
  }

  if (status == '' || BookingReducer.status != status) {
    switch (BookingReducer.status) {
      case 'Booking/reachedMultiLocationRequest':
        status = BookingReducer.status;
        break;
      case 'Booking/reachedMultiLocationSuccess':
        status = BookingReducer.status;
        setBtn(1);
        // onUpdateTabPress(6, 1);
        break;
      case 'Booking/reachedMultiLocationFailure':
        status = BookingReducer.status;
        break;
    }
  }

  if (status == '' || BookingReducer.status != status) {
    switch (BookingReducer.status) {
      case 'Booking/reachedLocationRequest':
        status = BookingReducer.status;
        break;
      case 'Booking/reachedLocationSuccess':
        status = BookingReducer.status;

        if (AcceptBookingRes?.payment_mode == 'cash') {
          setTab(5);
          // onUpdateTabPress(6, 0);
        } else {
          setTab(6);
          // onUpdateTabPress(6, 0);
        }

        break;
      case 'Booking/reachedLocationFailure':
        status = BookingReducer.status;
        break;
    }
  }

  if (status == '' || BookingReducer.status != status) {
    switch (BookingReducer.status) {
      case 'Booking/confirmArrivalRequest':
        status = BookingReducer.status;
        break;
      case 'Booking/confirmArrivalSuccess':
        status = BookingReducer.status;

        setTab(2);
        onUpdateTabPress(2, 0);

        break;
      case 'Booking/confirmArrivalFailure':
        status = BookingReducer.status;
        console.log('666');
        break;
    }
  }

  useEffect(() => {
    if (Platform.OS == 'android') {
      subscribeLocationLocationforAndroid();
    } else {
      subscribeLocationLocationforIOS();
    }

    return () => {
      if (Platform.OS == 'android') {
        Geolocation.clearWatch(watchId);
      } else {
        Geolocation.clearWatch(watchId);
      }
    };
  }, []);

  let lastUpdateTime = 0;
  const updateInterval = 3000; // 3 seconds

  const subscribeLocationLocationforAndroid = () => {
    watchId.current = Geolocation.watchPosition(
      position => {
        const currentTime = Date.now();
        if (currentTime - lastUpdateTime >= updateInterval) {
          lastUpdateTime = currentTime;

          let body = {
            latitude: parseFloat(position?.coords?.latitude),
            longitude: parseFloat(position?.coords?.longitude),
            angle: Number(position?.coords?.heading),
            createdAt: Date.now(),
          };

          console.log('yyyyy', position);
          setLatitude(parseFloat(position?.coords?.latitude));
          setLongitude(parseFloat(position?.coords?.longitude));
          setAngle(Number(position?.coords?.heading) + 230);

          // firestore()
          //   .collection('liveTracking')
          //   .doc(String(AcceptBookingRes?.booking_id))
          //   .collection('path')
          //   .add(body)
          //   .then(() => {
          //     console.log('Android Location updated!', body);
          //   })
          //   .catch(error => {
          //     console.error('Error adding document: ', error);

          //   });
        }
      },
      error => {
        console.log('Geolocation error:', error);
      },
      {
        enableHighAccuracy: true,
        distanceFilter: 10,
      },
    );
  };

  const subscribeLocationLocationforIOS = () => {
    watchId.current = Geolocation.watchPosition(
      position => {
        const currentTime = Date.now();
        if (currentTime - lastUpdateTime >= updateInterval) {
          lastUpdateTime = currentTime;

          let body = {
            latitude: parseFloat(position?.coords?.latitude),
            longitude: parseFloat(position?.coords?.longitude),
            angle: Number(position?.coords?.heading),
            createdAt: Date.now(),
          };

          console.log('yyyyy', position);
          setLatitude(parseFloat(position?.coords?.latitude));
          setLongitude(parseFloat(position?.coords?.longitude));
          setAngle(Number(position?.coords?.heading) + 230);

          // firestore()
          //   .collection('liveTracking')
          //   .doc(String(AcceptBookingRes?.booking_id))
          //   .collection('path')
          //   .add(body)
          //   .then(() => {
          //     console.log('Android Location updated!', body);
          //   })
          //   .catch(error => {
          //     console.error('Error adding document: ', error);

          //   });
        }
      },
      error => {
        console.log('Geolocation error:', error);
      },
      {
        enableHighAccuracy: true,
        distanceFilter: 10,
      },
    );
  };

  const isDeviceLocationEnabled = () => {
    return new Promise(resolve => {
      Geolocation.getCurrentPosition(
        () => {
          console.log('isDeviceLocationEnabled:', true);
          resolve(true);
        },
        () => {
          console.log('isDeviceLocationEnabled:', false);
          resolve(false);
        },
        {
          enableHighAccuracy: false,
          timeout: 5000,
          maximumAge: 0,
        },
      );
    });
  };

  const enableDeviceLocation = () => {
    Alert.alert(
      'Location Off',
      'Please enable device location services to continue.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Open Settings',
          onPress: async () => {
            try {
              shouldCheckLocationOnResume.current = true;
              if (Platform.OS === 'android' && Linking.sendIntent) {
                await Linking.sendIntent(
                  'android.settings.LOCATION_SOURCE_SETTINGS',
                );
              } else {
                await Linking.openSettings();
              }
            } catch (error) {
              console.log('Failed to open settings:', error);
            }
          },
        },
      ],
    );
  };

  const checkAndFetchCurrentLocation = () => {
    isDeviceLocationEnabled().then(isEnabled => {
      console.log('Location enabled value:', isEnabled);
      if (!isEnabled) {
        enableDeviceLocation();
        return;
      }
      locAccess();
    });
  };

  // Lat Long Update to Firebase Firestore

  useEffect(() => {
    let body = {
      latitude: parseFloat(latitude),
      longitude: parseFloat(longitude),
      angle: Number(angle),
      createdAt: Date.now(),
    };

    if (AcceptBookingRes?.booking_id) {
      console.log('123456789');
      firestore()
        .collection('liveTracking')
        .doc(String(AcceptBookingRes?.booking_id))
        .collection('path')
        .add(body)
        .then(() => {
          console.log('Android Location updated!', body);
        })
        .catch(error => {
          console.error('Error adding document: ', error);
        });
    } else {
      console.log('98765432');
      firestore()
        .collection('driverTracking')
        .doc(String(AcceptBookingRes?.booking_id))
        .collection('path')
        .add(body)
        .then(() => {
          console.log('Android Location updated!', body);
        })
        .catch(error => {
          console.error('Error adding document: ', error);
        });
    }
  }, [latitude, longitude]);

  useEffect(() => {
    IsInternetConnected()
      .then(() => {
        checkAndFetchCurrentLocation();
        dispatch(getUserDetailRequest());
        dispatch(getCancleReasonRequest());
        dispatch(sosListingRequest());
        dispatch(showBookingListRequest());
        dispatch(checkPrevDataRequest());
      })
      .catch(() => {
        Toast('Network connection problem');
      });
  }, []);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', nextAppState => {
      const cameToForeground =
        /inactive|background/.test(appState.current) &&
        nextAppState === 'active';

      if (cameToForeground && shouldCheckLocationOnResume.current) {
        shouldCheckLocationOnResume.current = false;
        checkAndFetchCurrentLocation();
      }

      appState.current = nextAppState;
    });

    return () => {
      subscription.remove();
    };
  }, []);

  useEffect(() => {
    OnCancelTripRes !== null && setTab(0);
  }, [OnCancelTripRes]);

  useEffect(() => {
    tab == 0 && dispatch(OnCancelTrip(null));
  }, [tab]);

  const handleOpenMap = (mylat, mylng, deslat, deslng) => {
    let url = '';

    if (Platform.OS === 'android') {
      url = `https://www.google.com/maps/dir/?api=1&origin=${Number(
        mylat,
      )},${Number(mylng)}&destination=${Number(deslat)},${Number(
        deslng,
      )}&directionsmode=driving&travelmode=driving&dir_action=navigate`;
    } else {
      // For iOS, use Apple Maps
      url = `http://maps.apple.com/?saddr=${Number(mylat)},${Number(
        mylng,
      )}&daddr=${Number(deslat)},${Number(deslng)}`;
    }

    // Open the map application with the provided URL
    Linking.openURL(url).catch(err => console.error('An error occurred', err));
  };

  const callNumber = phone => {
    console.log('callNumber ----> ', phone);
    let phoneNumber = '';
    if (Platform.OS === 'android') {
      phoneNumber = `tel:${phone}`;
    } else {
      phoneNumber = `telprompt:${phone}`;
    }
    // Linking.openURL(phoneNumber);
    dispatch(
      freeCallRequest({
        from: getUserDetailRes?.mobile_number,
        to: phone,
      }),
    );
  };

  const onCurrentPress = () => {
    if (mapRef.current && longitude && latitude) {
      mapRef.current.animateToRegion(
        {
          latitude: latitude,
          longitude: longitude,
          latitudeDelta: 0.005,
          longitudeDelta: 0.0021,
        },
        3000,
      );
    }
  };

  // Marker and Map Smooth Tracking Animation

  useEffect(() => {
    if (Platform.OS === 'android') {
      if (markerRef.current) {
        markerRef.current.animateMarkerToCoordinate(
          { latitude, longitude },
          2000,
        ); // Duration between points
      }
    } else {
      coordinate
        .timing({
          ...{ latitude, longitude },
          latitudeDelta: 0.4,
          longitudeDelta: 0.4,
        })
        .start();
    }

    if (mapRef.current && longitude && latitude) {
      mapRef.current.animateToRegion(
        {
          latitude: latitude,
          longitude: longitude,
          latitudeDelta: 0.005,
          longitudeDelta: 0.0021,
          // latitudeDelta: 0.4,
          // longitudeDelta: 0.4,
        },
        2000,
      );
    }
  }, [latitude, longitude]);

  const onConfromArrivalPress = () => {
    IsInternetConnected()
      .then(() => {
        dispatch(
          confirmArrivalRequest({
            booking_id: AcceptBookingRes?.uuid,
            lat: latitude,
            long: longitude,
          }),
        );
      })
      .catch(() => {
        Toast('Network connection problem');
      });
  };

  useMemo(() => {
    if (checkPrevDataRes?.page_no !== 0 || checkPrevDataRes?.page_no !== null) {
      setTab(
        checkPrevDataRes?.length == 0 ? 0 : Number(checkPrevDataRes?.page_no),
      );
      setBtn(Number(checkPrevDataRes?.btn_no));

      if (
        Object.keys(checkPrevDataRes).length !== 0 ||
        checkPrevDataRes?.length !== 0
      ) {
        dispatch(previousDataSuccess(checkPrevDataRes));
      }
      // dispatch(startTripWithOtpSuccess(checkPrevDataRes));
    }
  }, [checkPrevDataRes]);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Loader visible={isProLoading || bookingLoading} />

      {renderMap()}

      <View style={{ ...styles.btmCon, bottom: insets.bottom }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          {tab == 0 || tab == 5 || tab == 6 || tab == 7 ? (
            <View />
          ) : (
            <TouchableOpacity
              style={{
                ...styles.SosBtn,
                alignSelf: 'flex-start',
                backgroundColor: COLORS.white,
                marginLeft: normalize(10),
                display: tab == 0 ? 'none' : 'flex',
              }}
              // onPress={() => setShowSos(true)}

              onPress={() => {
                if (tab == 1 || tab == 2) {
                  handleOpenMap(
                    latitude,
                    longitude,
                    AcceptBookingRes?.from_address?.lat,
                    AcceptBookingRes?.from_address?.long,
                  );
                } else if (
                  tab == 4 &&
                  AcceptBookingRes?.to_address?.length > 1
                ) {
                  if (btn == 0) {
                    handleOpenMap(
                      Number(AcceptBookingRes?.from_address?.lat),
                      Number(AcceptBookingRes?.from_address?.long),
                      Number(AcceptBookingRes?.to_address?.[0].lat),
                      Number(AcceptBookingRes?.to_address?.[0].long),
                    );
                  } else {
                    handleOpenMap(
                      Number(AcceptBookingRes?.to_address?.[0].lat),
                      Number(AcceptBookingRes?.to_address?.[0].long),
                      Number(AcceptBookingRes?.to_address?.[1].lat),
                      Number(AcceptBookingRes?.to_address?.[1].long),
                    );
                  }
                } else {
                  handleOpenMap(
                    Number(AcceptBookingRes?.from_address?.lat),
                    Number(AcceptBookingRes?.from_address?.long),
                    Number(AcceptBookingRes?.to_address?.[0].lat),
                    Number(AcceptBookingRes?.to_address?.[0].long),
                  );
                }
              }}
            >
              <Image
                style={{
                  height: normalize(20),
                  width: normalize(20),
                  resizeMode: 'contain',
                  tintColor: COLORS.black,
                }}
                source={ICONS.Location}
              />
            </TouchableOpacity>
          )}

          <View>
            <TouchableOpacity
              style={styles.SosBtn}
              onPress={() => setShowSos(true)}
            >
              <Text style={styles.txtRB12}>SOS</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.crntBtn}
              onPress={() => onCurrentPress()}
            >
              <Image style={styles.crntIcon} source={ICONS.CurrentLocation} />
            </TouchableOpacity>
          </View>
        </View>

        <View
          style={{
            ...styles.blkCon,
          }}
        >
          {tab == 0 && (
            <View style={styles.faj}>
              <View style={styles.Container}>
                <Image
                  style={styles.profilePic}
                  source={{ uri: getUserDetailRes?.profile_picture }}
                />
                <View style={{ width: '70%' }}>
                  <Text
                    numberOfLines={2}
                    style={{ ...styles.txtMB, color: COLORS.white }}
                  >
                    {getUserDetailRes?.full_name}
                  </Text>
                  {!getUserDetailRes?.vehicle?.name ? (
                    <Text
                      numberOfLines={2}
                      style={{ ...styles.txtRB9, color: COLORS.white }}
                    >
                      Please Add Your vehicle Info
                    </Text>
                  ) : (
                    <View>
                      <Text
                        numberOfLines={1}
                        style={{ ...styles.txtRB9, color: COLORS.white }}
                      >
                        {getUserDetailRes?.vehicle?.name} -{' '}
                        {getUserDetailRes?.vehicle?.plate_no}
                      </Text>
                      <Text
                        numberOfLines={1}
                        style={{ ...styles.txtRB9, color: COLORS.white }}
                      >
                        Ride Hour -{' '}
                        {getUserDetailRes?.vehicle?.ride_hour
                          ? getUserDetailRes?.vehicle?.ride_hour
                          : '00'}
                      </Text>
                    </View>
                  )}
                </View>
              </View>
              <View>
                <Text style={styles.txtRG}>
                  {online ? 'Active' : 'Inactive'}
                </Text>
                <Pressable
                  onPress={
                    () => {
                      if (getUserDetailRes?.all_documents_submitted == false) {
                        Toast('Please Upload your Documents');
                      } else if (
                        getUserDetailRes?.all_documents_approved == false
                      ) {
                        Toast('Please wait for Document Verification');
                      } else ToggleStatus();
                    }
                    // setOnline(!online)
                  }
                >
                  <LinearGradient
                    colors={
                      online ? ['#C0FFD8', '#86A993'] : ['#FFAC9A', '#A36355']
                    }
                    style={styles.ActiveBtn}
                  >
                    <View
                      style={{
                        ...styles.indicator,
                        backgroundColor: online ? '#1AAD50' : 'red',
                        alignSelf: online ? 'flex-end' : 'flex-start',
                      }}
                    />
                  </LinearGradient>
                </Pressable>
              </View>
            </View>
          )}

          {tab == 1 && (
            <View>
              <View style={styles.faj}>
                <View style={styles.Container}>
                  <Image
                    style={styles.profilePic}
                    source={{ uri: AcceptBookingRes?.profile_picture }}
                  />
                  <View style={{ width: '70%' }}>
                    <Text
                      numberOfLines={1}
                      style={{ ...styles.txtMB, color: COLORS.white }}
                    >
                      {AcceptBookingRes?.is_guest == 1
                        ? AcceptBookingRes?.name
                        : AcceptBookingRes?.user}
                    </Text>

                    <View
                      style={{ flexDirection: 'row', alignItems: 'center' }}
                    >
                      <Image style={styles.grIcon} source={ICONS.GreenPin} />
                      <Text
                        numberOfLines={1}
                        style={{ ...styles.txtRB9, color: COLORS.white }}
                      >
                        {AcceptBookingRes?.from_address?.address}
                      </Text>
                    </View>
                  </View>
                </View>

                <View style={{ flexDirection: 'row' }}>
                  <View>
                    <TouchableOpacity onPress={() => navigate('Chat')}>
                      <Image source={ICONS.Message} style={styles.icon} />
                    </TouchableOpacity>
                    <View
                      style={{
                        position: 'absolute',
                        height: normalize(5.5),
                        width: normalize(5.5),
                        borderRadius: 50,
                        backgroundColor: 'red',
                        right: normalize(7),
                      }}
                    />
                  </View>
                  <TouchableOpacity
                    onPress={() => {
                      AcceptBookingRes?.is_guest == 1
                        ? callNumber(AcceptBookingRes?.phone)
                        : callNumber(AcceptBookingRes?.customer_mobile);
                    }}
                  >
                    <Image source={ICONS.Call} style={styles.icon} />
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.line} />

              <>
                <Button
                  onPress={() => {
                    // handleOpenMap(
                    //   latitude,
                    //   longitude,
                    //   AcceptBookingRes?.from_address?.lat,
                    //   AcceptBookingRes?.from_address?.long,
                    // );
                    // setTab(2);
                    // onUpdateTabPress(2, 0);
                    onConfromArrivalPress();
                  }}
                  // title="Start Trip"
                  title="Confirm Arrival"
                  style1={{
                    marginVertical: 0,
                    marginTop: normalize(10),
                  }}
                  style={{ color: COLORS.white }}
                />

                <Button
                  onPress={() => setModalVisible1(true)}
                  title="Cancel Trip"
                  style1={{
                    marginVertical: 0,
                    marginTop: normalize(10),
                    backgroundColor: COLORS.red,
                  }}
                  style={{ color: COLORS.white }}
                />
              </>
            </View>
          )}

          {tab == 2 && (
            <View>
              <View
                style={{
                  marginBottom:
                    Platform.OS == 'ios' && isKeyboardVisible
                      ? keyboardHeight + normalize(10)
                      : 0,
                }}
              >
                <View style={styles.faj}>
                  <View style={styles.Container}>
                    <Image
                      style={styles.profilePic}
                      source={{ uri: AcceptBookingRes?.profile_picture }}
                    />
                    <View style={{ width: '70%' }}>
                      <Text
                        numberOfLines={1}
                        style={{ ...styles.txtMB, color: COLORS.white }}
                      >
                        {AcceptBookingRes?.is_guest == 1
                          ? AcceptBookingRes?.name
                          : AcceptBookingRes?.user}
                      </Text>

                      <View
                        style={{ flexDirection: 'row', alignItems: 'center' }}
                      >
                        <Image style={styles.grIcon} source={ICONS.GreenPin} />
                        <Text
                          numberOfLines={1}
                          style={{ ...styles.txtRB9, color: COLORS.white }}
                        >
                          {AcceptBookingRes?.from_address?.address}
                        </Text>
                      </View>
                    </View>
                  </View>

                  <View style={{ flexDirection: 'row' }}>
                    <View>
                      <TouchableOpacity onPress={() => navigate('Chat')}>
                        <Image source={ICONS.Message} style={styles.icon} />
                      </TouchableOpacity>
                      <View
                        style={{
                          position: 'absolute',
                          height: normalize(5.5),
                          width: normalize(5.5),
                          borderRadius: 50,
                          backgroundColor: 'red',
                          right: normalize(7),
                        }}
                      />
                    </View>
                    <TouchableOpacity
                      onPress={() => {
                        AcceptBookingRes?.is_guest == 1
                          ? callNumber(AcceptBookingRes?.phone)
                          : callNumber(AcceptBookingRes?.customer_mobile);
                      }}
                    >
                      <Image source={ICONS.Call} style={styles.icon} />
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={styles.line} />

                <View
                  style={{ ...styles.faj, marginHorizontal: normalize(10) }}
                >
                  <Text style={styles.txtMW10}>
                    Enter OTP to start the Ride
                  </Text>
                  <OTPInput
                    code={pin}
                    setCode={setPin}
                    maximumLength={4}
                    setIsPinReady={status => {
                      if (status) {
                        Keyboard.dismiss();
                      }
                    }}
                  />
                </View>
              </View>
            </View>
          )}

          {tab == 4 && (
            <View>
              <View style={styles.fj}>
                <View style={styles.Container1}>
                  <Image
                    style={styles.profilePic}
                    source={{ uri: AcceptBookingRes?.profile_picture }}
                  />
                  <View style={{ width: '70%' }}>
                    <Text
                      numberOfLines={1}
                      style={{ ...styles.txtMB, color: COLORS.white }}
                    >
                      {AcceptBookingRes?.is_guest == 1
                        ? AcceptBookingRes?.name
                        : AcceptBookingRes?.user}
                    </Text>

                    <View
                      style={{ flexDirection: 'row', alignItems: 'center' }}
                    >
                      <Image style={styles.grIcon} source={ICONS.GreenPin} />
                      <Text
                        numberOfLines={1}
                        style={{ ...styles.txtRB9, color: COLORS.white }}
                      >
                        {AcceptBookingRes?.from_address?.address}
                      </Text>
                    </View>
                    <FlatList
                      data={AcceptBookingRes?.to_address}
                      keyExtractor={(item, index) => `${index}`}
                      renderItem={({ item }) => {
                        return (
                          <>
                            <View style={styles.dashLine} />

                            <View
                              style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                              }}
                            >
                              <Image
                                style={styles.grIcon}
                                source={ICONS.RedPin}
                              />
                              <Text
                                numberOfLines={1}
                                style={{
                                  ...styles.txtRB9,
                                  color: COLORS.white,
                                }}
                              >
                                {item?.address}
                              </Text>
                            </View>
                          </>
                        );
                      }}
                    />
                  </View>
                </View>
              </View>
              {AcceptBookingRes?.to_address?.length > 1 ? (
                btn == 0 ? (
                  <Button
                    title={'Reached 1st Destination'}
                    style1={{
                      marginVertical: 0,
                      marginTop: normalize(10),
                    }}
                    style={{ color: COLORS.white }}
                    onPress={() => {
                      onMultiReachedPress(latitude, longitude);
                      onUpdateTabPress(6, 1);
                    }}
                  />
                ) : (
                  <Button
                    title={'Reached Final Destination'}
                    style1={{
                      marginVertical: 0,
                      marginTop: normalize(10),
                    }}
                    style={{ color: COLORS.white }}
                    onPress={() => {
                      onReachedPress(latitude, longitude);
                      onUpdateTabPress(6, 0);
                    }}
                  />
                )
              ) : (
                <Button
                  title={'Reached Final Destination'}
                  style1={{
                    marginVertical: 0,
                    marginTop: normalize(10),
                  }}
                  style={{ color: COLORS.white }}
                  onPress={() => {
                    onReachedPress(latitude, longitude);
                    onUpdateTabPress(6, 0);
                  }}
                />
              )}
            </View>
          )}

          {tab == 5 && AcceptBookingRes?.payment_mode == 'cash' && (
            <View>
              <View
                style={{
                  ...styles.faj,
                  marginHorizontal: normalize(10),
                  marginBottom: normalize(10),
                }}
              >
                <View>
                  <Text style={styles.txtR14}>Ride Complete</Text>
                  <Text
                    style={{
                      ...styles.txtR10,
                      color: '#1BDD62',
                      textTransform: 'capitalize',
                    }}
                  >
                    Payment Method- {AcceptBookingRes?.payment_mode}
                  </Text>
                </View>

                <View>
                  <Text style={styles.txtR10}>Sub Total</Text>
                  <Text style={styles.txtR14}>
                    ₹ {reachedLocationRes?.data?.data?.transaction?.amount}
                  </Text>
                </View>
              </View>
              <Button
                title={'Payment Received'}
                style1={{ marginVertical: 0, backgroundColor: COLORS.red }}
                style={{ color: COLORS.white }}
                onPress={() => setModalVisible(true)}
              />
            </View>
          )}

          {tab == 6 && (
            <View>
              <View
                style={{
                  ...styles.faj,
                  marginHorizontal: normalize(10),
                  marginBottom: normalize(10),
                }}
              >
                <View>
                  <Text style={styles.txtR14}>Ride Complete</Text>
                  <Text
                    style={{
                      ...styles.txtR10,
                      color: '#1BDD62',
                      textTransform: 'capitalize',
                    }}
                  >
                    Payment Received via {AcceptBookingRes?.payment_mode}
                  </Text>
                </View>

                <View>
                  <Text style={styles.txtR10}>Sub Total</Text>
                  <Text style={styles.txtR14}>
                    ₹ {reachedLocationRes?.data?.data?.transaction?.amount}
                  </Text>
                </View>
              </View>
              <Button
                title={'End Trip'}
                style1={{ marginVertical: 0 }}
                style={{ color: COLORS.white }}
                onPress={() => {
                  dispatch(
                    completeTripRequest({
                      is_complete: 1,
                      uuid: AcceptBookingRes?.uuid,
                    }),
                  );
                  onUpdateTabPress(0, 0);
                }}
              />
            </View>
          )}
        </View>
      </View>

      <Modal
        isVisible={isModalVisible}
        onBackdropPress={() => setModalVisible(false)}
      >
        <View style={styles.modalcon}>
          <View style={styles.modalView}>
            <View style={styles.CheckCon}>
              <Image style={styles.CheckIcon} source={ICONS.check} />
            </View>
            <Text style={{ ...styles.txtMB, marginVertical: normalize(5) }}>
              Payment Received
            </Text>

            <View style={styles.btnCon}>
              <TouchableOpacity
                style={{ paddingVertical: normalize(10), width: '49%' }}
                onPress={() => setModalVisible(false)}
              >
                <Text
                  style={{
                    ...styles.txtR14,
                    color: COLORS.inactiveTab,
                    textAlign: 'center',
                  }}
                >
                  Cancel
                </Text>
              </TouchableOpacity>
              <View style={styles.vLine} />
              <TouchableOpacity
                style={{ paddingVertical: normalize(10), width: '49%' }}
                onPress={() => {
                  setModalVisible(false), setTab(6);
                  onUpdateTabPress(6, 0);
                }}
              >
                <Text
                  style={{
                    ...styles.txtR14,
                    color: COLORS.red,
                    textAlign: 'center',
                  }}
                >
                  Done
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        isVisible={isModalVisible1}
        onBackdropPress={() => setModalVisible1(false)}
      >
        <View style={styles.modalcon}>
          <Loader visible={isProLoading || bookingLoading} />
          <View style={styles.modalView}>
            <Text style={{ ...styles.txtM, marginVertical: normalize(5) }}>
              Select Reason
            </Text>
            <View
              style={{
                ...styles.input,
                height: normalize(40),
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <Text
                numberOfLines={1}
                style={{
                  ...styles.txtR,
                  color: reason !== '' ? COLORS.black : '#C8C7CC',
                  width: '90%',
                }}
              >
                {reason !== null ? reason?.title : 'Select Reason'}
              </Text>

              <TouchableOpacity onPress={() => setShow(!show)}>
                <Image
                  style={{
                    ...styles.drop,
                    transform: [{ rotate: show ? '90deg' : '-90deg' }],
                  }}
                  source={ICONS.BackIcon}
                />
              </TouchableOpacity>
            </View>

            {show && (
              <View style={styles.dropCon}>
                <FlatList
                  data={getCancleReasonRes}
                  showsVerticalScrollIndicator={false}
                  keyExtractor={(item, index) => `${index}`}
                  ItemSeparatorComponent={<View style={styles.line} />}
                  renderItem={({ item, index }) => {
                    return (
                      <TouchableOpacity
                        onPress={() => {
                          setReason(item);
                          setShow(false);
                        }}
                      >
                        <Text
                          style={{
                            fontFamily: FONTS.Regular,
                            fontSize: normalize(13),
                            color: COLORS.black,
                            marginVertical: normalize(5),
                          }}
                        >
                          {item?.title}
                        </Text>
                      </TouchableOpacity>
                    );
                  }}
                />
              </View>
            )}

            <TextInput
              placeholder="Write your reason"
              placeholderTextColor={'#C8C7CC'}
              multiline={true}
              style={styles.input}
              value={des}
              onChangeText={e => setDes(e)}
            />

            <View style={styles.btnCon}>
              <TouchableOpacity
                style={{ paddingVertical: normalize(10), width: '49%' }}
                onPress={() => {
                  setModalVisible1(false);
                  setDes('');
                  setReason(null);
                }}
              >
                <Text style={{ ...styles.txtRB14, color: '#C8C7CC' }}>
                  Cancel
                </Text>
              </TouchableOpacity>
              <View style={styles.vLine} />
              <TouchableOpacity
                style={{ paddingVertical: normalize(10), width: '49%' }}
                onPress={() => {
                  onCancelPress();
                }}
              >
                <Text style={{ ...styles.txtRB14, color: COLORS.red }}>
                  Submit
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        isVisible={showSos}
        onBackdropPress={() => setShowSos(false)}
        onBackButtonPress={() => setShowSos(false)}
      >
        <View style={styles.modalcon}>
          <View style={styles.modalView}>
            <Text style={{ ...styles.txtM, marginVertical: normalize(5) }}>
              SOS
            </Text>

            <FlatList
              data={sosListingRes?.slice(0, 3)}
              keyExtractor={(item, index) => `${index}`}
              renderItem={({ item, index }) => {
                return (
                  <TouchableOpacity
                    onPress={() => {
                      if (
                        String(item?.option_name)?.toLocaleLowerCase() ==
                        'chat with caborbit'
                      ) {
                        // console.log('chat plz');
                        setShowSos(false);
                        navigate('AdminChat');
                        // Toast('Chat with Admin is Under Progress');
                      } else {
                        setShowSos(false);
                        callNumber(Number(item?.cantact));
                      }
                    }}
                    style={{
                      width: Dimensions.get('window').width * 0.8,
                      ...styles.fa,
                    }}
                  >
                    <Image
                      source={
                        String(item?.option_name)?.toLocaleLowerCase() ==
                        'chat with caborbit'
                          ? ICONS.Message
                          : ICONS.phone
                      }
                      style={{
                        height: normalize(16),
                        width: normalize(16),
                        marginRight: normalize(10),
                      }}
                    />
                    <Text
                      style={{
                        ...styles.txtMB,
                        textTransform: 'capitalize',
                        borderBottomWidth: normalize(1),
                        paddingVertical: normalize(8),
                        borderColor: '#ccc',
                        width: '85%',
                      }}
                    >
                      {item?.option_name}
                    </Text>
                  </TouchableOpacity>
                );
              }}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  // container: {
  //   ...StyleSheet.absoluteFillObject,
  // },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  dashLine: {
    height: normalize(20),
    borderWidth: normalize(1),
    borderColor: COLORS.inactiveTab,
    borderStyle: 'dashed',
    width: 0,
    marginLeft: normalize(6),
  },
  pin: {
    height: normalize(21),
    width: normalize(21),
    resizeMode: 'contain',
  },
  fa: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: normalize(22),
  },
  txtRG: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.inactiveTab,
    textAlign: 'center',
  },
  txtMB: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(12),
    color: COLORS.black,
  },
  txtRB: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(14),
    color: COLORS.black,
    width: normalize(220),
    height: normalize(40),
    alignItems: 'center',
  },
  txtRB9: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(9),
    color: '#4B4B4B',
  },
  txtR14: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(14),
    color: COLORS.white,
  },
  txtR10: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(10),
    color: COLORS.white,
  },
  crossicon: {
    height: normalize(16),
    width: normalize(16),
    resizeMode: 'contain',
    marginLeft: normalize(10),
  },
  line: {
    width: '100%',
    height: normalize(1),
    backgroundColor: COLORS.inactive,
    marginVertical: normalize(6),
  },
  srcCon: {
    height: normalize(25),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  crntBtn: {
    alignSelf: 'flex-end',
  },
  crntIcon: {
    height: normalize(60),
    width: normalize(60),
  },
  txtRB12: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.white,
    textAlign: 'center',
  },
  txtBB: {
    fontFamily: FONTS.Bold,
    fontSize: normalize(20),
    color: '#262628',
    textAlign: 'center',
  },
  gifticon: {
    height: normalize(104),
    width: normalize(203),
    resizeMode: 'contain',
    alignSelf: 'center',
    marginTop: normalize(15),
  },
  modalcon: { flex: 1, justifyContent: 'flex-end', alignItems: 'center' },
  btn: {
    paddingVertical: normalize(7),
    paddingHorizontal: normalize(20),
    borderRadius: normalize(5),
  },
  btmCon: {
    position: 'absolute',
    width: '100%',
  },
  blkCon: {
    backgroundColor: '#000000CF',
    paddingVertical: normalize(15),
    paddingHorizontal: normalize(18),
    width: '100%',
    borderTopRightRadius: normalize(10),
    borderTopLeftRadius: normalize(10),
  },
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
  Container: { flexDirection: 'row', alignItems: 'center', width: '70%' },
  Container1: { flexDirection: 'row', width: '70%' },
  NotificationCon: {
    padding: normalize(12),
    backgroundColor: COLORS.white,
    borderRadius: normalize(16),
    position: 'absolute',
    width: '100%',
    marginTop:
      Platform.OS == 'ios'
        ? normalize(30)
        : StatusBar.currentHeight + normalize(5),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  timeTxt: {
    position: 'absolute',
    bottom: normalize(-15),
    left: normalize(8),
    fontFamily: FONTS.Regular,
    fontSize: normalize(10),
    color: '#242E42',
  },
  SosBtn: {
    height: normalize(40),
    width: normalize(40),
    borderRadius: normalize(100),
    backgroundColor: COLORS.red,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-end',
    marginRight: normalize(10),
  },
  ActiveBtn: {
    height: normalize(26),
    width: normalize(55),
    borderRadius: normalize(20),
    padding: normalize(2),
    justifyContent: 'center',
  },
  indicator: {
    borderRadius: 100,
    height: normalize(18),
    width: normalize(18),
    // backgroundColor: '#1AAD50',
  },
  faj: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  fj: { flexDirection: 'row', justifyContent: 'space-between' },
  icon: {
    height: normalize(30),
    width: normalize(30),
    marginHorizontal: normalize(4),
  },
  grIcon: {
    height: normalize(15),
    width: normalize(15),
    resizeMode: 'contain',
    marginRight: normalize(5),
  },

  modalcon: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  modalView: {
    width: Dimensions.get('window').width * 0.9,
    backgroundColor: COLORS.white,
    borderRadius: normalize(16),
    alignItems: 'center',
    overflow: 'hidden',
  },
  CheckIcon: {
    height: normalize(50),
    width: normalize(50),
    resizeMode: 'contain',
    tintColor: COLORS.white,
  },
  CheckCon: {
    height: normalize(80),
    width: normalize(80),
    backgroundColor: '#FFD243',
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: normalize(15),
    marginBottom: normalize(5),
  },
  vLine: {
    width: normalize(1),
    backgroundColor: COLORS.inactive,
    height: '100%',
  },
  btnCon: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: normalize(1),
    borderTopColor: COLORS.inactive,
    marginTop: normalize(20),
    justifyContent: 'space-between',
  },
  inputModal: {
    height: normalize(120),
    backgroundColor: COLORS.white,
    borderRadius: normalize(8),
    width: '90%',
    marginVertical: normalize(10),
    textAlignVertical: 'top',
    paddingHorizontal: normalize(10),
    fontFamily: FONTS.Regular,
    fontSize: normalize(13),
    color: COLORS.black,
    borderWidth: normalize(1),
    borderColor: '#B4B4B4',
  },
  txtM: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(14),
    color: '#242E42',
    textAlign: 'center',
  },
  input: {
    height: normalize(120),
    backgroundColor: COLORS.white,
    borderRadius: normalize(8),
    width: '90%',
    marginVertical: normalize(10),
    textAlignVertical: 'top',
    paddingHorizontal: normalize(10),
    fontFamily: FONTS.Regular,
    fontSize: normalize(13),
    color: COLORS.black,
    borderWidth: normalize(1),
    borderColor: '#B4B4B4',
  },
  drop: {
    height: normalize(14),
    width: normalize(14),
    resizeMode: 'contain',
  },
  txtR: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(14),
    color: COLORS.black,
  },
  dropCon: {
    height: normalize(150),
    backgroundColor: COLORS.white,
    borderRadius: normalize(8),
    width: '90%',
    marginVertical: normalize(10),
    paddingHorizontal: normalize(10),
    borderWidth: normalize(1),
    borderColor: '#B4B4B4',
  },
  txtRB14: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(14),
    color: COLORS.black,
    textAlign: 'center',
  },
});
