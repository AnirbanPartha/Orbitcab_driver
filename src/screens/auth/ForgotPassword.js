import {
  Dimensions,
  FlatList,
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  KeyboardAvoidingView,
  Keyboard,
} from 'react-native';
import React, {useState} from 'react';
import {COLORS, FONTS, ICONS, IMAGES} from '../../themes/Themes';
import normalize from '../../utils/helpers/normalize';
import {useNavigation} from '@react-navigation/native';
import {goBack, navigate} from '../../utils/helpers/RootNaivgation';
import Button from '../../components/Button';
import {
  forgetPasswordRequest,
  typeCheckRequest,
} from '../../redux/reducer/AuthReducer';
import Toast from '../../utils/helpers/Toast';
import IsInternetConnected from '../../utils/helpers/IsInternetConnected';
import {useDispatch, useSelector} from 'react-redux';
import Loader from '../../utils/helpers/Loader';
import { SafeAreaView } from 'react-native-safe-area-context';

const ForgotPassword = () => {
  const dispatch = useDispatch();
  const {loading} = useSelector(e => e.AuthReducer);
  const navigation = useNavigation();
  const [mobile, setMobile] = useState('');
  const [lemail, setLEmail] = useState('');
  const [pin, setPin] = useState('');
  const [select, setSelect] = useState(-1);
  const Options = [
    'Send to your register email id',
    'Send to your register mobile number',
  ];

  const onVerificationPress = () => {
    if (mobile.trim('') == '' && lemail.trim('') == '') {
      Toast('Please Enter Your Mobile Number Or Email Id');
    } else {
      let objEmail = {
        email: lemail,
        type: 'driver',
      };
      let objPhone = {
        mobile_number: mobile,
        type: 'driver',
      };

      IsInternetConnected()
        .then(() => {
          dispatch(
            forgetPasswordRequest(mobile.trim('') == '' ? objEmail : objPhone),
          );
          dispatch(
            typeCheckRequest({
              type: mobile.trim('') == '' ? 'email' : 'phone',
              value: mobile.trim('') == '' ? lemail : mobile,
            }),
          );
        })
        .catch(() => {
          Toast('Network connection problem');
        });
    }
  };

  console.log('777', loading);
  return (
    <SafeAreaView style={styles.container}>
      <Loader visible={loading} />
      <KeyboardAvoidingView style={{flex: 1}}>
        <ScrollView style={{flex: 1}} showsVerticalScrollIndicator={false}>
          <TouchableOpacity onPress={() => goBack()}>
            <Image source={ICONS.BackIcon} style={styles.backicon} />
          </TouchableOpacity>
          <Image source={IMAGES.AuthTopImg} style={styles.icon} />

          <Text style={styles.txtSB}>Chose a way to confirm that it's you</Text>

          <View
            style={{
              paddingHorizontal: normalize(30),
              width: '100%',
            }}>
            <Text style={{...styles.txtr12}}>
              These are your available login methods.
            </Text>

            {/* <FlatList
              data={Options}
              renderItem={({item, index}) => {
                return (
                  <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <TouchableOpacity
                      style={styles.langview}
                      onPress={() => {
                        setSelect(index);
                      }}>
                      {select == index && <View style={styles.dot} />}
                    </TouchableOpacity>
                    <Text style={styles.txtr15}>{item}</Text>
                  </View>
                );
              }}
            /> */}

            <View style={styles.mobilecon}>
              <Image source={ICONS.Flag} style={styles.flagicon} />
              <View style={styles.triangle} />
              <View
                style={{
                  height: '100%',
                  backgroundColor: COLORS.inactive,
                  width: normalize(1),
                }}
              />
              <Text style={{...styles.txtr, marginHorizontal: normalize(6)}}>
                +91
              </Text>

              <TextInput
                placeholder="Registered Mobile Number"
                placeholderTextColor={COLORS.inactiveTab}
                style={{...styles.input}}
                value={mobile}
                onChangeText={e => setMobile(e)}
                keyboardType="numeric"
              />
            </View>

            <Text
              style={{
                ...styles.txtor,
                textAlign: 'center',
                marginTop: normalize(14),
              }}>
              or
            </Text>

            <TextInput
              placeholder="Registered email Id"
              placeholderTextColor={COLORS.inactiveTab}
              keyboardType="email-address"
              style={styles.einput}
              value={lemail}
              onChangeText={e => setLEmail(e)}
            />

            <Button
              onPress={() => onVerificationPress()}
              title={'Send Verification Code'}
              style={{color: COLORS.white}}
              style1={{marginVertical: normalize(20), width: '90%'}}
            />
          </View>
          <Text
            onPress={() => navigate('Terms')}
            style={{...styles.txtr, marginVertical: normalize(10)}}>
            Terms and Conditions | Privacy Policy
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ForgotPassword;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },

  icon: {
    height: normalize(200),
    width: '100%',
    resizeMode: 'stretch',
    marginTop: normalize(10),
  },
  backicon: {
    height: normalize(20),
    width: normalize(12),
    resizeMode: 'stretch',
    marginTop: normalize(30),
    marginLeft: normalize(15),
  },

  txtr12: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.black,
    textAlign: 'center',
    marginBottom: normalize(20),
  },

  btn: {
    height: normalize(40),
    width: '90%',
    borderRadius: normalize(8),
    backgroundColor: COLORS.red,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: normalize(20),
  },

  btntxt: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.white,
  },
  txtSB: {
    fontFamily: FONTS.SemiBold,
    fontSize: normalize(16),
    color: COLORS.black,
    textAlign: 'center',
    marginTop: normalize(16),
    marginBottom: normalize(5),
  },

  langview: {
    height: normalize(24),
    width: normalize(24),
    borderWidth: normalize(1),
    borderRadius: normalize(100),
    borderColor: COLORS.boder,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: normalize(5),
  },
  dot: {
    height: normalize(18),
    width: normalize(18),
    backgroundColor: COLORS.black,
    borderRadius: 100,
  },
  txtr15: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.black,
    marginLeft: normalize(10),
  },
  txtr: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(9),
    color: COLORS.black,
    // position: 'absolute',
    // bottom: normalize(5),
    alignSelf: 'center',
  },

  einput: {
    height: normalize(40),
    borderWidth: normalize(1),
    borderRadius: normalize(8),
    borderColor: COLORS.inactive,
    // marginHorizontal: normalize(10),
    paddingHorizontal: normalize(10),
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.black,
    marginTop: normalize(14),
  },
  txtor: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(10),
    color: 'rgba(0, 0, 0, 0.5)',
    textAlign: 'center',
  },
  flagicon: {
    height: normalize(14),
    width: normalize(20),
    resizeMode: 'contain',
  },
  mobilecon: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: normalize(1),
    borderRadius: normalize(8),
    borderColor: COLORS.inactive,
    // marginHorizontal: normalize(10),
    paddingHorizontal: normalize(10),
    marginTop: normalize(14),
  },
  triangle: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: normalize(5),
    borderRightWidth: normalize(5),
    borderTopWidth: normalize(5),
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: COLORS.black,
    marginHorizontal: normalize(6),
  },
  input: {
    height: normalize(40),
    paddingHorizontal: normalize(4),
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.black,
    width: '70%',
  },
});
