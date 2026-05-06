import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {COLORS, FONTS, ICONS, IMAGES} from '../../themes/Themes';
import Header from '../../components/Header';
import normalize from '../../utils/helpers/normalize';
import {goBack, navigate} from '../../utils/helpers/RootNaivgation';
import {useDispatch, useSelector} from 'react-redux';
import IsInternetConnected from '../../utils/helpers/IsInternetConnected';
import {submitRatingRequest} from '../../redux/reducer/BookingReducer';
import Toast from '../../utils/helpers/Toast';
import { SafeAreaView } from 'react-native-safe-area-context';

const Rating = () => {
  const dispatch = useDispatch();
  const [rating, setRating] = useState(0);
  const [des, setDes] = useState('');
  const {
    bookingLoading,
    AcceptBookingRes,
    startTripWithOtpRes,
    OnCancelTripRes,
    completeTripRes,
  } = useSelector(e => e.BookingReducer);

  const onSubmitPress = () => {
    if (rating == 0) {
      Toast('Please give a Rating');
    } else if (des == '') {
      Toast('Please Write your Comment');
    } else {
      IsInternetConnected()
        .then(() => {
          dispatch(
            submitRatingRequest({
              uuid: completeTripRes?.uuid,
              rating: rating,
              user_id: completeTripRes?.user_id,
              comment: des,
            }),
          );
        })
        .catch(() => {
          Toast('Network connection problem');
        });
    }
  };

  console.log('27', rating);
  return (
    <SafeAreaView style={styles.mainCon}>
      <View
        style={{
          paddingHorizontal: normalize(18),
        }}>
        {/* <Header title={'Rating'} /> */}
        <View style={styles.headerCon}>
          <TouchableOpacity
            onPress={() => goBack()}
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              height: normalize(30),
              width: normalize(30),
            }}>
            <Image style={styles.dropdown} source={ICONS.BackIcon} />
          </TouchableOpacity>
          <Text style={styles.txtMB}>Rating</Text>

          <View style={{height: normalize(30), width: normalize(30)}} />
        </View>
      </View>
      <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
        <View style={styles.Container}>
          <Image
            style={styles.profilePic}
            source={{uri: completeTripRes?.profile_picture}}
          />
          <Text style={styles.txtRB}>
            {completeTripRes?.is_guest == 1
              ? completeTripRes?.name
              : completeTripRes?.user}
          </Text>
          <Text style={styles.txtBB}>How is your trip?</Text>
          <Text style={{...styles.txtRB, color: '#8A8A8F'}}>
            Your feedback will help improve driving experience
          </Text>

          {/* <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              width: '90%',
              marginVertical: normalize(5),
            }}>
            <Image style={styles.star} source={ICONS.activeStar} />
            <Image style={styles.star} source={ICONS.activeStar} />
            <Image style={styles.star} source={ICONS.activeStar} />
            <Image style={styles.star} source={ICONS.activeStar} />
            <Image style={styles.star} source={ICONS.inactiveStar} />
          </View> */}

          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              width: '90%',
              marginVertical: normalize(5),
            }}>
            <TouchableOpacity
              onPress={() => {
                setRating(1);
              }}>
              <Image
                style={styles.star}
                source={rating >= 1 ? ICONS.activeStar : ICONS.inactiveStar}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setRating(2);
              }}>
              <Image
                style={styles.star}
                source={rating >= 2 ? ICONS.activeStar : ICONS.inactiveStar}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setRating(3);
              }}>
              <Image
                style={styles.star}
                source={rating >= 3 ? ICONS.activeStar : ICONS.inactiveStar}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setRating(4);
              }}>
              <Image
                style={styles.star}
                source={rating >= 4 ? ICONS.activeStar : ICONS.inactiveStar}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setRating(5);
              }}>
              <Image
                style={styles.star}
                source={rating >= 5 ? ICONS.activeStar : ICONS.inactiveStar}
              />
            </TouchableOpacity>
          </View>

          <TextInput
            placeholder="Additional comments..."
            placeholderTextColor={'#C8C7CC'}
            multiline={true}
            style={styles.input}
            value={des}
            onChangeText={e => setDes(e)}
          />

          <TouchableOpacity
            style={{
              ...styles.btn,
              marginTop: normalize(10),
            }}
            onPress={() => {
              onSubmitPress();
              
            }}>
            <Text style={{...styles.txtRB, color: COLORS.white}}>
              Submit Review
            </Text>
          </TouchableOpacity>

          <Text onPress={() => goBack()} style={styles.txtM}>
            Skip for Now
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Rating;

const styles = StyleSheet.create({
  mainCon: {
    flex: 1,
    backgroundColor: COLORS.yellow,
  },
  profilePic: {
    height: normalize(80),
    width: normalize(80),
    borderRadius: normalize(100),
    alignSelf: 'center',
    marginTop: normalize(-40),
  },
  txtRB: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(13),
    color: COLORS.black,
    marginTop: normalize(5),
    textAlign: 'center',
  },
  txtBB: {
    fontFamily: FONTS.Bold,
    fontSize: normalize(20),
    color: COLORS.black,
    marginTop: normalize(5),
  },
  txtM: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(12),
    color: COLORS.black,
    textDecorationLine: 'underline',
    marginVertical: normalize(10),
  },
  btn: {
    height: normalize(40),
    width: '100%',
    borderRadius: normalize(8),
    backgroundColor: COLORS.red,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: normalize(5),
  },
  input: {
    height: normalize(120),
    backgroundColor: '#EFEFF480',
    borderRadius: normalize(8),
    width: '100%',
    marginVertical: normalize(10),
    textAlignVertical: 'top',
    paddingHorizontal: normalize(10),
    fontFamily: FONTS.Regular,
    fontSize: normalize(13),
    color: COLORS.black,
  },
  star: {
    height: normalize(35),
    width: normalize(35),
    resizeMode: 'contain',
  },
  Container: {
    backgroundColor: COLORS.white,
    marginTop: normalize(80),
    borderRadius: normalize(8),
    alignItems: 'center',
    paddingHorizontal: normalize(12),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.34,
    shadowRadius: 5.27,
    elevation: 6,
    marginBottom: normalize(40),
    marginHorizontal: normalize(18),
  },

  headerCon: {
    marginTop: normalize(35),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  dropdown: {
    height: normalize(18),
    width: normalize(12),
    resizeMode: 'contain',
  },
  txtMB: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(16),
    color: '#262628',
    textAlign: 'center',
  },
});
