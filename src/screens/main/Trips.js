import {
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import {COLORS, FONTS, ICONS, IMAGES} from '../../themes/Themes';
import normalize from '../../utils/helpers/normalize';
import {goBack, navigate} from '../../utils/helpers/RootNaivgation';
import {useDispatch, useSelector} from 'react-redux';
import {
  getOngoingTripRequest,
  getTripHistoryRequest,
  tripHistoryDetailsRequest,
} from '../../redux/reducer/BookingReducer';
import Loader from '../../utils/helpers/Loader';
import IsInternetConnected from '../../utils/helpers/IsInternetConnected';
import Toast from '../../utils/helpers/Toast';
import {useFocusEffect} from '@react-navigation/native';
import MonthPicker from 'react-native-month-year-picker';
import moment from 'moment';
import {MapPolygon} from 'react-native-maps';

const Trips = () => {
  const dispatch = useDispatch();
  const {bookingLoading, getOngoingTripRes, getTripHistoryRes} = useSelector(
    e => e.BookingReducer,
  );
  const [tab, setTab] = useState(0);
  const [date, setDate] = useState(new Date());
  const [show, setShow] = useState(false);

  const showPicker = useCallback(value => setShow(value), []);

  const onValueChange = useCallback(
    (event, newDate) => {
      const selectedDate = newDate || date;

      showPicker(false);
      setDate(selectedDate);
      dispatch(
        getTripHistoryRequest({
          month: moment(selectedDate).format('MM'),
          year: moment(selectedDate).format('YYYY'),
        }),
      );
    },
    [date, showPicker],
  );

  useFocusEffect(
    useCallback(() => {
      IsInternetConnected()
        .then(() => {
          dispatch(getOngoingTripRequest());
          dispatch(
            getTripHistoryRequest({
              month: moment(date).format('MM'),
              year: moment(date).format('YYYY'),
            }),
          );
        })
        .catch(() => {
          Toast('Network connection problem');
        });
    }, []),
  );

  // useEffect(() => {
  //   IsInternetConnected()
  //     .then(() => {
  //       dispatch(getOngoingTripRequest());
  //       dispatch(getTripHistoryRequest());
  //     })
  //     .catch(() => {
  //       Toast('Network connection problem');
  //     });
  // }, []);

  // console.log('123', typeof getOngoingTripRes);

  // console.log('75', {
  //   month: moment(date).format('MM'),
  //   year: moment(date).format('YYYY'),
  // });

  return (
    <SafeAreaView style={styles.main}>
      <Loader visible={bookingLoading} />
      <View style={styles.headerCon}>
        <TouchableOpacity onPress={() => goBack()}>
          <Image style={styles.dropdown} source={ICONS.BackIcon} />
        </TouchableOpacity>
        <Text style={styles.txtMB16}>My Trips</Text>

        <TouchableOpacity
          style={styles.DeleteIcon}
          onPress={() => {
            setShow(true);
          }}>
          {tab == 0 && (
            <Image style={styles.DeleteIcon} source={ICONS.Calendar} />
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.tabCon}>
        <TouchableOpacity
          style={{
            ...styles.tabBtn,
            backgroundColor: tab == 0 ? COLORS.yellow : '#EEEEEE',
          }}
          onPress={() => setTab(0)}>
          <Text
            style={{
              ...styles.txtRB12,
              color: tab == 0 ? COLORS.white : COLORS.black,
            }}>
            History
          </Text>
        </TouchableOpacity>
        {/* <TouchableOpacity
          style={{
            ...styles.tabBtn,
            backgroundColor: tab == 1 ? COLORS.yellow : '#EEEEEE',
          }}
          onPress={() => setTab(1)}>
          <Text
            style={{
              ...styles.txtRB12,
              color: tab == 1 ? COLORS.white : COLORS.black,
            }}>
            Scheduled
          </Text>
        </TouchableOpacity> */}
        <TouchableOpacity
          style={{
            ...styles.tabBtn,
            backgroundColor: tab == 2 ? COLORS.yellow : '#EEEEEE',
          }}
          onPress={() => setTab(2)}>
          <Text
            style={{
              ...styles.txtRB12,
              color: tab == 2 ? COLORS.white : COLORS.black,
            }}>
            On Going
          </Text>
        </TouchableOpacity>
      </View>

      {tab == 2 &&
        (getOngoingTripRes !== '' ? (
          <>
            <View style={styles.fj}>
              <View style={styles.Container1}>
                <Image
                  style={styles.profilePic}
                  source={{uri: getOngoingTripRes?.profile_picture}}
                />
                <View style={{width: '70%'}}>
                  <Text style={styles.txtRB9}>
                    Trip Id - {getOngoingTripRes?.booking_id}
                  </Text>
                  <Text numberOfLines={1} style={styles.txtMB}>
                    {getOngoingTripRes?.user}
                  </Text>

                  <View style={styles.fa}>
                    <View
                      style={{
                        alignItems: 'center',
                        marginRight: normalize(4),
                      }}>
                      <Image style={styles.pin} source={ICONS.GreenPin} />

                      {getOngoingTripRes?.to_address?.map(e => {
                        return (
                          <View style={{alignItems: 'center'}}>
                            <View style={styles.dashLine} />
                            <Image style={styles.pin} source={ICONS.RedPin} />
                          </View>
                        );
                      })}
                    </View>

                    <View>
                      <Text
                        style={{...styles.txtRG, marginTop: normalize(2)}}
                        numberOfLines={1}>
                        {getOngoingTripRes?.from_address?.address}
                      </Text>

                      {getOngoingTripRes?.to_address?.map(e => {
                        return (
                          <View>
                            <View style={styles.line} />
                            <Text style={styles.txtRG} numberOfLines={1}>
                              {e?.address}
                            </Text>
                          </View>
                        );
                      })}
                    </View>
                  </View>
                </View>
              </View>

              <View style={{alignItems: 'flex-end'}}>
                <Text style={{...styles.txtRB9, color: COLORS.red}}>
                  {/* {parseFloat(
                  Number(getOngoingTripRes?.distance) * 0.001,
                ).toFixed(2)}
                Km */}

                  {getOngoingTripRes?.distance
                    ? Number(getOngoingTripRes?.distance) > 1000
                      ? parseFloat(
                          Number(getOngoingTripRes?.distance) / 1000,
                        ).toFixed(2)
                      : parseFloat(Number(getOngoingTripRes?.distance)).toFixed(
                          2,
                        )
                    : null}
                  {Number(getOngoingTripRes?.distance) > 1000 ? ' Km' : ' M'}
                </Text>
                <Text style={styles.txtRB9}>
                  Est time :
                  {/* {parseFloat(
                  Number(getOngoingTripRes?.duration) * 0.000277778,
                ).toFixed(2)}{' '}
                min */}
                  {getOngoingTripRes?.duration
                    ? Number(getOngoingTripRes?.duration) > 60 * 60
                      ? parseFloat(
                          Number(getOngoingTripRes?.duration) / (60 * 60),
                        ).toFixed(2)
                      : parseFloat(Number(getOngoingTripRes?.duration)).toFixed(
                          2,
                        )
                    : null}
                  {Number(getOngoingTripRes?.duration) > 60 * 60
                    ? ' h'
                    : ' min'}
                </Text>
              </View>
            </View>

            <View style={styles.progressBack}>
              <View style={styles.progressBar} />
              <View style={{marginLeft: normalize(-10)}}>
                <Image style={{...styles.pin}} source={ICONS.GreenPin} />
                <Image style={styles.Bike} source={ICONS.Bike} />
              </View>
              <Image style={styles.BigRedPin} source={ICONS.RedPin} />
            </View>
          </>
        ) : (
          <Text
            style={{
              ...styles.txtRB12,
              marginTop: normalize(50),
              textAlign: 'center',
            }}>
            No trip details found.
          </Text>
        ))}

      {/* {tab == 1 && (
        <>
          <FlatList
            data={Array(2)}
            renderItem={() => {
              return (
                <View style={styles.fj}>
                  <View style={styles.Container1}>
                    <Image style={styles.profilePic} source={IMAGES.DemoOne} />
                    <View style={{width: '70%'}}>
                      <Text style={styles.txtRB9}>Trip Id - 89589485</Text>
                      <Text numberOfLines={1} style={styles.txtMB}>
                        Gregory Smith
                      </Text>

                      <View style={styles.fa}>
                        <View
                          style={{
                            alignItems: 'center',
                            marginRight: normalize(4),
                          }}>
                          <Image style={styles.pin} source={ICONS.GreenPin} />
                          <View style={styles.dashLine} />
                          <Image style={styles.pin} source={ICONS.RedPin} />
                        </View>

                        <View>
                          <Text style={styles.txtRG} numberOfLines={1}>
                            7958 Swift Village
                          </Text>

                          <View style={styles.line} />

                          <Text style={styles.txtRG} numberOfLines={1}>
                            105 William St, Chicago, US
                          </Text>
                        </View>
                      </View>
                    </View>
                  </View>

                  <View
                    style={{
                      alignItems: 'flex-end',
                      justifyContent: 'space-between',
                    }}>
                    <View>
                      <Text style={{...styles.txtRB9}}>Scheduled On :</Text>
                      <Text style={{...styles.txtRB9, color: '#11893D'}}>
                        Monday, 4.30pm
                      </Text>
                    </View>

                    <TouchableOpacity
                      style={styles.viewbtn}
                      onPress={() => navigate('ScheduledTripDetails')}>
                      <Image style={styles.eye} source={ICONS.Eye} />
                      <Text style={styles.txtRB8}>View details</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            }}
          />
        </>
      )} */}

      {tab == 0 && (
        <>
          <FlatList
            data={getTripHistoryRes}
            keyExtractor={(item, index) => `${index}`}
            renderItem={({item, index}) => {
              // console.log('222',item?.id);
              return (
                <View style={styles.fj}>
                  <View style={styles.Container1}>
                    <Image
                      style={styles.profilePic}
                      source={{
                        uri:
                          item?.is_guest == '1'
                            ? item?.guest_image
                            : item?.profile_picture,
                      }}
                    />
                    <View style={{width: '70%'}}>
                      <Text numberOfLines={1} style={styles.txtMB}>
                        {item?.is_guest == '1' ? item?.name : item?.user}
                      </Text>

                      <View style={styles.fa}>
                        <View
                          style={{
                            alignItems: 'center',
                            marginRight: normalize(4),
                          }}>
                          <Image style={styles.pin} source={ICONS.GreenPin} />
                          <View style={styles.dashLine} />
                          <Image style={styles.pin} source={ICONS.RedPin} />
                        </View>

                        <View>
                          <Text style={styles.txtRG} numberOfLines={1}>
                            {item?.from_address?.address}
                          </Text>

                          <View style={styles.line} />

                          <Text style={styles.txtRG} numberOfLines={1}>
                            {item?.to_address?.[0]?.address}
                          </Text>
                        </View>
                      </View>
                    </View>
                  </View>

                  <View
                    style={{
                      alignItems: 'flex-end',
                      justifyContent: 'space-between',
                    }}>
                    <TouchableOpacity
                      style={styles.viewbtn}
                      onPress={() =>
                        dispatch(
                          tripHistoryDetailsRequest({booking_id: item?.id}),
                        )
                      }>
                      <Image style={styles.eye} source={ICONS.Eye} />
                      <Text style={styles.txtRB8}>View details</Text>
                    </TouchableOpacity>

                    <View style={{alignItems: 'flex-end'}}>
                      {/* {index == 0 && ( */}
                      <Text style={{...styles.txtRB12}}>
                        ₹{item?.transaction?.amount}
                      </Text>
                      {/* )} */}
                      <Text
                        style={{
                          ...styles.txtRB9,
                          color:
                            item?.status == 6 || item?.status == 7
                              ? COLORS.red
                              : '#11893D',
                        }}>
                        {/* {index == 0 ? 'Cancelled' : 'Completed'} */}

                        {item?.status == 0
                          ? 'Pending'
                          : item?.status == 1
                          ? 'Booked'
                          : item?.status == 2
                          ? 'On the way to rider'
                          : item?.status == 3
                          ? 'Reached Rider Location'
                          : item?.status == 4
                          ? 'Started'
                          : item?.status == 5
                          ? 'Completed'
                          : item?.status == 6
                          ? 'Cancelled by driver'
                          : item?.status == 7
                          ? 'Cancelled by rider'
                          : 'No Status Found'}
                      </Text>
                    </View>
                  </View>
                </View>
              );
            }}
            ListEmptyComponent={
              <Text
                style={{
                  ...styles.txtRB12,
                  marginTop: normalize(50),
                  textAlign: 'center',
                }}>
                No trip details found.
              </Text>
            }
          />
        </>
      )}

      {show && (
        <MonthPicker
          onChange={onValueChange}
          value={date}
          // minimumDate={new Date()}
          // maximumDate={new Date(2025, 5)}
          maximumDate={new Date()}
          locale="en"
        />
      )}
    </SafeAreaView>
  );
};

export default Trips;

const styles = StyleSheet.create({
  main: {flex: 1, backgroundColor: COLORS.white},
  headerCon: {
    marginTop: normalize(35),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: normalize(18),
  },
  dropdown: {
    height: normalize(18),
    width: normalize(12),
    resizeMode: 'contain',
  },
  DeleteIcon: {
    height: normalize(20),
    width: normalize(20),
    resizeMode: 'contain',
  },
  tabCon: {
    backgroundColor: '#EEEEEE',
    height: normalize(40),
    width: '90%',
    alignSelf: 'center',
    borderRadius: normalize(5),
    marginTop: normalize(35),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: normalize(5),
  },
  tabBtn: {
    width: '50%',
    height: '100%',
    borderRadius: normalize(5),
    justifyContent: 'center',
    alignItems: 'center',
  },
  txtRB12: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: '#242E42',
  },
  txtMB16: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(16),
    color: '#262628',
    textAlign: 'center',
  },
  txtMB: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(14),
    color: COLORS.black,
  },

  fj: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginHorizontal: normalize(16),
    borderRadius: normalize(15),
    paddingVertical: normalize(10),
    paddingLeft: normalize(10),
    paddingRight: normalize(5),
    marginVertical: normalize(6),
  },
  Container1: {flexDirection: 'row', width: '60%'},
  profilePic: {
    height: normalize(42),
    width: normalize(42),
    resizeMode: 'contain',
    marginRight: normalize(10),
    borderRadius: 100,
  },

  txtRB9: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(9),
    color: '#242E42',
  },
  txtRB8: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(8),
    color: COLORS.white,
  },
  dashLine: {
    height: normalize(12),
    borderWidth: normalize(1),
    borderColor: COLORS.inactiveTab,
    borderStyle: 'dashed',
    width: 0,
  },
  fa: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pin: {
    height: normalize(20),
    width: normalize(20),
    resizeMode: 'contain',
  },
  txtRG: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(9),
    color: COLORS.black,
  },
  line: {
    width: '100%',
    height: normalize(1),
    backgroundColor: COLORS.inactive,
    marginVertical: normalize(8),
  },
  BigRedPin: {
    height: normalize(28),
    width: normalize(20),
    position: 'absolute',
    right: 0,
    bottom: normalize(2),
  },
  Bike: {
    height: normalize(40),
    width: normalize(50),
    position: 'absolute',
    bottom: normalize(15),
    resizeMode: 'contain',
    right: normalize(15),
  },
  progressBack: {
    backgroundColor: '#D5D5D5',
    height: normalize(5),
    borderRadius: normalize(5),
    marginHorizontal: normalize(16),
    marginTop: normalize(70),
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBar: {
    backgroundColor: '#11893D',
    height: normalize(5),
    borderRadius: normalize(5),
    width: '50%',
  },
  eye: {
    height: normalize(10),
    width: normalize(10),
    resizeMode: 'contain',
    marginRight: normalize(4),
  },
  viewbtn: {
    backgroundColor: '#262628',
    paddingVertical: normalize(5),
    paddingHorizontal: normalize(7),
    borderRadius: normalize(7),
    flexDirection: 'row',
    alignItems: 'center',
  },
});
