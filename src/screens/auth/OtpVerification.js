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
import OTPInputOne from '../../components/OTPInputOne';
import Button from '../../components/Button';
import {useDispatch, useSelector} from 'react-redux';
import Toast from '../../utils/helpers/Toast';
import {resentOtpRequest} from '../../redux/reducer/AuthReducer';
import IsInternetConnected from '../../utils/helpers/IsInternetConnected';
import Loader from '../../utils/helpers/Loader';
import { SafeAreaView } from 'react-native-safe-area-context';

const OtpVerification = () => {
  const dispatch = useDispatch();
  const {forgetPasswordResponse, typeCheckRes, loading} = useSelector(
    e => e?.AuthReducer,
  );
  const navigation = useNavigation();
  const [pin, setPin] = useState('');

  // console.log('forgetPasswordResponse', forgetPasswordResponse);

  const onVerify = () => {
    if (pin == '') {
      Toast('Please Enter your OTP');
    } else if (forgetPasswordResponse?.otp == pin) {
      Toast('OTP Verified Successfully');
      navigate('ResetPassword');
    } else {
      Toast('Wrong OTP');
      setPin('');
    }
  };

  const onResentPress = () => {
    // if (mobile.trim('') == '' && lemail.trim('') == '') {
    //   Toast('Please Enter Your Mobile Number Or Email Id');
    // } else {
    let objEmail = {
      email: typeCheckRes?.value,
      type: 'driver',
    };
    let objPhone = {
      mobile_number: typeCheckRes?.value,
      type: 'driver',
    };

    IsInternetConnected()
      .then(() => {
        dispatch(
          resentOtpRequest(typeCheckRes?.type == 'phone' ? objPhone : objEmail),
        );
      })
      .catch(() => {
        Toast('Network connection problem');
      });
    // }
  };

  console.log('typeCheckRes', typeCheckRes);
  return (
    <SafeAreaView style={styles.container}>
      <Loader visible={loading} />
      <KeyboardAvoidingView style={{flex: 1}}>
        <ScrollView style={{flex: 1}} showsVerticalScrollIndicator={false}>
          <TouchableOpacity onPress={() => goBack()}>
            <Image source={ICONS.BackIcon} style={styles.backicon} />
          </TouchableOpacity>
          <Image source={IMAGES.AuthTopImg} style={styles.icon} />

          <OTPInputOne
            code={pin}
            setCode={setPin}
            maximumLength={4}
            setIsPinReady={status => {
              if (status) {
                Keyboard.dismiss();
              }
            }}
            style={{marginTop: normalize(30)}}
          />

          <View
            style={{
              paddingHorizontal: normalize(30),
              width: '100%',
            }}>
            <Text style={{...styles.txtr13, marginVertical: normalize(20)}}>
              Enter your OTP code here. {'\n'}Don't get any OTP{' '}
              <Text
                onPress={() => onResentPress()}
                style={{...styles.txtr13, color: COLORS.red}}>
                Resend Now
              </Text>
            </Text>

            <Button
              onPress={() => onVerify()}
              title={'Verify Now'}
              style={{color: COLORS.white}}
              style1={{marginVertical: normalize(20)}}
            />

            <Text style={{...styles.txtr13, marginVertical: normalize(20)}}>
              OTP : {forgetPasswordResponse?.otp}
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default OtpVerification;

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
    color: 'rgba(0, 0, 0, 0.5)',
    marginHorizontal: normalize(20),
  },
  txtr13: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(13),
    color: COLORS.black,
    textAlign: 'center',
  },

  btn: {
    height: normalize(40),
    width: '85%',
    borderRadius: normalize(8),
    backgroundColor: COLORS.red,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: normalize(20),
  },

  btntxt: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(11),
    color: COLORS.white,
  },
});
