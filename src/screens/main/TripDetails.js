import {
  Dimensions,
  FlatList,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {COLORS, FONTS, ICONS, IMAGES} from '../../themes/Themes';
import normalize from '../../utils/helpers/normalize';
import Header from '../../components/Header';
import Button from '../../components/Button';
import {useDispatch, useSelector} from 'react-redux';
import moment from 'moment';
import Modal from 'react-native-modal';
import Loader from '../../utils/helpers/Loader';
import {
  disputesListRequest,
  submitDisputesRequest,
} from '../../redux/reducer/ProfileReducer';
import IsInternetConnected from '../../utils/helpers/IsInternetConnected';
import Toast from '../../utils/helpers/Toast';
var status = '';

const TripDetails = () => {
  const dispatch = useDispatch();
  const {tripHistoryDetailsRes, bookingLoading} = useSelector(
    e => e.BookingReducer,
  );
  const {disputesListRes, isProLoading} = useSelector(e => e.ProfileReducer);
  const ProfileReducer = useSelector(state => state.ProfileReducer);

  const [isModalVisible1, setModalVisible1] = useState(false);
  const [reason, setReason] = useState(null);
  const [des, setDes] = useState('');
  const [show, setShow] = useState(false);

  useEffect(() => {
    dispatch(disputesListRequest());
  }, []);

  const submitPress = () => {
    if (reason == null) {
      Toast('Please Select a Reason');
    } else if (des == '') {
      Toast('Please Write your detail Reason');
    } else {
      IsInternetConnected()
        .then(() => {
          dispatch(
            submitDisputesRequest({
              dispute_id: reason?.id,
              booking_id: tripHistoryDetailsRes?.uuid,
              comment: des,
              type: 'driver',
            }),
          );
        })
        .catch(() => {
          Toast('Network connection problem');
        });
    }
  };

  if (status == '' || ProfileReducer.profile_status != status) {
    console.log('123');
    switch (ProfileReducer.profile_status) {
      case 'Profile/submitDisputesRequest':
        status = ProfileReducer.profile_status;
        break;
      case 'Profile/submitDisputesSuccess':
        status = ProfileReducer.profile_status;
        console.log('234');
        setModalVisible1(false);
        setDes('');
        setReason('');
        break;
      case 'Profile/submitDisputesFailure':
        status = ProfileReducer.profile_status;
        break;
    }
  }
  // console.log('23', tripHistoryDetailsRes);
  // console.log('2000', tripHistoryDetailsRes?.status);

  console.log('90', isProLoading);
  return (
    <SafeAreaView style={styles.main}>
      <Header title={'Trip Details'} />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.fj}>
          <View style={{...styles.Container1, width: '100%'}}>
            <Image
              style={styles.profilePic}
              source={{
                uri:
                  tripHistoryDetailsRes?.is_guest == '1'
                    ? tripHistoryDetailsRes?.guest_image
                    : tripHistoryDetailsRes?.profile_picture,
              }}
            />
            <View style={{width: '80%'}}>
              <Text style={styles.txtMB}>
                {tripHistoryDetailsRes?.is_guest == '1'
                  ? tripHistoryDetailsRes?.name
                  : tripHistoryDetailsRes?.user}
              </Text>

              <View>
                <View style={{flexDirection: 'row'}}>
                  <Image style={styles.pin} source={ICONS.GreenPin} />
                  <Text style={{...styles.txtRB9}}>
                    {tripHistoryDetailsRes?.from_address?.address}
                  </Text>
                </View>
                <FlatList
                  data={tripHistoryDetailsRes?.to_address}
                  renderItem={({item}) => {
                    return (
                      <>
                        <View style={styles.dashLine} />

                        <View
                          style={{
                            flexDirection: 'row',
                            // alignItems: 'center',
                          }}>
                          <Image style={styles.pin} source={ICONS.RedPin} />
                          <Text style={{...styles.txtRB9}}>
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
        </View>

        {/* <Image style={styles.map} source={ICONS.DetailMap} /> */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: normalize(20),
            paddingHorizontal: normalize(5),
          }}>
          <View>
            <View style={{...styles.fa}}>
              <Text style={{...styles.txtRB9}}>Trip Status : </Text>
              <Text
                style={{
                  ...styles.txtRB9,
                  color:
                    tripHistoryDetailsRes?.status == 6 ||
                    tripHistoryDetailsRes?.status == 7
                      ? COLORS.red
                      : '#11893D',
                }}>
                {tripHistoryDetailsRes?.status == 0
                  ? 'Pending'
                  : tripHistoryDetailsRes?.status == 1
                  ? 'Booked'
                  : tripHistoryDetailsRes?.status == 2
                  ? 'On the way to rider'
                  : tripHistoryDetailsRes?.status == 3
                  ? 'Reached Rider Location'
                  : tripHistoryDetailsRes?.status == 4
                  ? 'Started'
                  : tripHistoryDetailsRes?.status == 5
                  ? 'Completed'
                  : tripHistoryDetailsRes?.status == 6
                  ? 'Cancelled by driver'
                  : tripHistoryDetailsRes?.status == 7
                  ? 'Cancelled by rider'
                  : 'No Status Found'}
              </Text>
            </View>
            <View style={{...styles.fa}}>
              <Text style={{...styles.txtRB9}}>Payment Status : </Text>
              <Text
                style={{
                  ...styles.txtRB9,
                  color:
                    tripHistoryDetailsRes?.transaction?.status_text == 'pending'
                      ? COLORS.orange
                      : tripHistoryDetailsRes?.transaction?.status_text ==
                        'failed'
                      ? 'red'
                      : '#11893D',
                  textTransform: 'capitalize',
                }}>
                {tripHistoryDetailsRes?.transaction?.status_text}
              </Text>
            </View>
            <View style={{...styles.fa}}>
              <Text style={{...styles.txtRB9}}>Payment Mode : </Text>
              <Text
                style={{
                  ...styles.txtRB9,
                  color: '#11893D',
                  textTransform: 'capitalize',
                }}>
                {tripHistoryDetailsRes?.payment_mode} Payment
              </Text>
            </View>
          </View>

          <View style={{alignItems: 'center'}}>
            <Text style={{...styles.txtRB16}}>Trip Cost</Text>
            <Text style={{...styles.txtRB16}}>
              ₹{tripHistoryDetailsRes?.transaction?.amount}
            </Text>
          </View>
        </View>

        <View style={{...styles.fa, marginTop: normalize(20)}}>
          <Image style={styles.icon} source={ICONS.Clock} />
          <Text style={styles.txtRG10}>
            {moment(tripHistoryDetailsRes?.created_at).format('LT')}-{' '}
            {moment(tripHistoryDetailsRes?.updated_at).format('LT')}
          </Text>
          <Image style={styles.icon} source={ICONS.Calendar} />
          <Text style={styles.txtRG10}>
            {moment(tripHistoryDetailsRes?.created_at).format('DD.MM.YYYY')}
          </Text>
          <Image style={styles.icon} source={ICONS.Path} />
          <Text style={styles.txtRG10}>
            {tripHistoryDetailsRes?.distance
              ? Number(tripHistoryDetailsRes?.distance) > 1000
                ? parseFloat(
                    Number(tripHistoryDetailsRes?.distance) / 1000,
                  ).toFixed(2)
                : parseFloat(Number(tripHistoryDetailsRes?.distance)).toFixed(2)
              : null}
            {Number(tripHistoryDetailsRes?.distance) > 1000 ? ' Km' : ' M'}
          </Text>
        </View>

        <View style={{...styles.fa, marginTop: normalize(20)}}>
          <Text style={styles.txtRG10}>
            Obit Cab comission : ₹
            {tripHistoryDetailsRes?.payout?.comission
              ? tripHistoryDetailsRes?.payout?.comission
              : '0'}
          </Text>

          <Text style={styles.txtRG10}>
            Driver Earning : ₹
            {tripHistoryDetailsRes?.payout?.driver_amount
              ? tripHistoryDetailsRes?.payout?.driver_amount
              : '0'}
          </Text>
        </View>

        {tripHistoryDetailsRes?.bookings_reviews !== null && (
          <View>
            <View style={{...styles.fa, marginTop: normalize(10)}}>
              <Image
                style={styles.star}
                source={
                  tripHistoryDetailsRes?.bookings_reviews?.rating == '1' ||
                  tripHistoryDetailsRes?.bookings_reviews?.rating == '2' ||
                  tripHistoryDetailsRes?.bookings_reviews?.rating == '3' ||
                  tripHistoryDetailsRes?.bookings_reviews?.rating == '4' ||
                  tripHistoryDetailsRes?.bookings_reviews?.rating == '5'
                    ? ICONS.activeStar
                    : ICONS.inactiveStar
                }
              />
              <Image
                style={styles.star}
                source={
                  tripHistoryDetailsRes?.bookings_reviews?.rating == '2' ||
                  tripHistoryDetailsRes?.bookings_reviews?.rating == '3' ||
                  tripHistoryDetailsRes?.bookings_reviews?.rating == '4' ||
                  tripHistoryDetailsRes?.bookings_reviews?.rating == '5'
                    ? ICONS.activeStar
                    : ICONS.inactiveStar
                }
              />
              <Image
                style={styles.star}
                source={
                  tripHistoryDetailsRes?.bookings_reviews?.rating == '3' ||
                  tripHistoryDetailsRes?.bookings_reviews?.rating == '4' ||
                  tripHistoryDetailsRes?.bookings_reviews?.rating == '5'
                    ? ICONS.activeStar
                    : ICONS.inactiveStar
                }
              />
              <Image
                style={styles.star}
                source={
                  tripHistoryDetailsRes?.bookings_reviews?.rating == '4' ||
                  tripHistoryDetailsRes?.bookings_reviews?.rating == '5'
                    ? ICONS.activeStar
                    : ICONS.inactiveStar
                }
              />
              <Image
                style={styles.star}
                source={
                  tripHistoryDetailsRes?.bookings_reviews?.rating == '5'
                    ? ICONS.activeStar
                    : ICONS.inactiveStar
                }
              />
            </View>
            {/* {tripHistoryDetailsRes?.bookings_reviews?.comment !== '' && (
              <View> */}
            <Text
              style={{
                ...styles.txtRB14,
                textAlign: 'left',
                color: 'red',
                marginLeft: normalize(5),
              }}>
              Review
            </Text>

            <Text
              numberOfLines={8}
              style={{
                ...styles.txtRG10,
                borderWidth: normalize(1),
                borderColor: COLORS.black,
                padding: normalize(8),
              }}>
              {tripHistoryDetailsRes?.bookings_reviews?.comment !== ''
                ? tripHistoryDetailsRes?.bookings_reviews?.comment
                : 'No data Found'}
            </Text>
            {/* </View>
            )} */}
          </View>
        )}
      </ScrollView>
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          width: '100%',
          alignSelf: 'center',
        }}>
        <Button
          onPress={() => setModalVisible1(true)}
          title={'Raise a dispute'}
          style={{color: COLORS.white}}
        />
      </View>

      <Modal
        isVisible={isModalVisible1}
        onBackdropPress={() => setModalVisible1(false)}>
        <View style={styles.modalcon}>
          <Loader visible={isProLoading || bookingLoading} />
          <View style={styles.modalView}>
            <Text style={{...styles.txtM, marginVertical: normalize(5)}}>
              Select Reason
            </Text>
            <View
              style={{
                ...styles.input,
                height: normalize(40),
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <Text
                numberOfLines={1}
                style={{
                  ...styles.txtR,
                  color: reason !== '' ? COLORS.black : '#C8C7CC',
                  width: '90%',
                }}>
                {reason !== null ? reason?.comment : 'Select Reason'}
              </Text>

              <TouchableOpacity onPress={() => setShow(!show)}>
                <Image
                  style={{
                    ...styles.drop,
                    transform: [{rotate: show ? '90deg' : '-90deg'}],
                  }}
                  source={ICONS.BackIcon}
                />
              </TouchableOpacity>
            </View>

            {show && (
              <View style={styles.dropCon}>
                <FlatList
                  data={disputesListRes}
                  showsVerticalScrollIndicator={false}
                  keyExtractor={(item, index) => index.toString()}
                  ItemSeparatorComponent={<View style={styles.line} />}
                  renderItem={({item, index}) => {
                    return (
                      <TouchableOpacity
                        onPress={() => {
                          setReason(item);
                          setShow(false);
                        }}>
                        <Text
                          style={{
                            fontFamily: FONTS.Regular,
                            fontSize: normalize(13),
                            color: COLORS.black,
                            marginVertical: normalize(5),
                          }}>
                          {item?.comment}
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
                style={{paddingVertical: normalize(10), width: '49%'}}
                onPress={() => {
                  setModalVisible1(false);
                  setDes('');
                  setReason(null);
                }}>
                <Text style={{...styles.txtRB14, color: '#C8C7CC'}}>
                  Cancel
                </Text>
              </TouchableOpacity>
              <View style={styles.vLine} />
              <TouchableOpacity
                style={{paddingVertical: normalize(10), width: '49%'}}
                onPress={() => {
                  submitPress();
                }}>
                <Text style={{...styles.txtRB14, color: COLORS.red}}>
                  Submit
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default TripDetails;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: normalize(16),
  },
  fj: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: normalize(20),
  },
  Container1: {flexDirection: 'row', width: '60%'},
  profilePic: {
    height: normalize(42),
    width: normalize(42),
    resizeMode: 'contain',
    marginRight: normalize(10),
    borderRadius: 100,
  },
  txtMB: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(14),
    color: COLORS.black,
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
  dashLine: {
    height: normalize(14),
    // borderWidth: normalize(1),
    // borderColor: COLORS.inactiveTab,
    borderStyle: 'dashed',
    width: 0,
    marginLeft: normalize(9.5),
  },
  txtRG: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(9),
    color: COLORS.black,
  },
  txtRG10: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(10),
    color: COLORS.black,
    marginRight: normalize(16),
  },
  line: {
    width: '100%',
    height: 1,
    backgroundColor: COLORS.inactive,
    marginVertical: normalize(5),
  },
  txtRB9: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(10),
    color: '#242E42',
  },
  txtRB16: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(16),
    color: COLORS.black,
  },
  txtRB14: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(14),
    color: COLORS.red,
    marginTop: normalize(10),
    marginLeft: normalize(10),
  },
  map: {
    height: normalize(155),
    width: '100%',
    resizeMode: 'contain',
  },
  icon: {
    height: normalize(15),
    width: normalize(15),
    resizeMode: 'contain',
    marginRight: normalize(8),
  },
  star: {
    height: normalize(25),
    width: normalize(25),
    resizeMode: 'contain',
    marginRight: normalize(10),
  },
  txtM: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(14),
    color: '#242E42',
    textAlign: 'center',
  },
  vLine: {
    width: normalize(1),
    backgroundColor: COLORS.inactive,
    height: '100%',
  },
  modalcon: {flex: 1, justifyContent: 'flex-end', alignItems: 'center'},
  modalView: {
    width: Dimensions.get('window').width * 0.9,
    backgroundColor: COLORS.white,
    borderRadius: normalize(16),
    alignItems: 'center',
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
  btnCon: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: normalize(1),
    borderTopColor: COLORS.inactive,
    marginTop: normalize(20),
    justifyContent: 'space-between',
  },
});
