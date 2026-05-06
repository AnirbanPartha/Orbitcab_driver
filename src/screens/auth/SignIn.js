import {

  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {COLORS, FONTS, ICONS, IMAGES} from '../../themes/Themes';
import normalize from '../../utils/helpers/normalize';
import {useNavigation} from '@react-navigation/native';
import {navigate} from '../../utils/helpers/RootNaivgation';
import {useDispatch, useSelector} from 'react-redux';
import {
  loginRequest,
  registrationRequest,
} from '../../redux/reducer/AuthReducer';

import DeviceInfo from 'react-native-device-info';
import IsInternetConnected from '../../utils/helpers/IsInternetConnected';
import Toast from '../../utils/helpers/Toast';
import Loader from '../../utils/helpers/Loader';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import { SafeAreaView } from 'react-native-safe-area-context';

const SignIn = () => {
  const navigation = useNavigation();
  const {loading, FCMtoken} = useSelector(e => e.AuthReducer);
  const dispatch = useDispatch();
  const [tab, setTab] = useState(0);
  const [type, setType] = useState(0);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [repass, setRePass] = useState('');

  const [mobile, setMobile] = useState('');
  const [lemail, setLEmail] = useState('');
  const [lpass, setLPass] = useState('');
  const [rfcode, setRfcode] = useState('');

  const [pshow, setPShow] = useState(true);
  const [nshow, setNShow] = useState(true);
  const [cshow, setCShow] = useState(true);
  const [check, setCheck] = useState(false);

  let EmailReg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w\w+)+$/;
  const [deviceId, setDeviceId] = useState('Click below to get unique Id');
  const removeEmojis = string => {
    // emoji regex from the emoji-regex library
    const regex =
      /\uD83C\uDFF4(?:\uDB40\uDC67\uDB40\uDC62(?:\uDB40\uDC65\uDB40\uDC6E\uDB40\uDC67|\uDB40\uDC77\uDB40\uDC6C\uDB40\uDC73|\uDB40\uDC73\uDB40\uDC63\uDB40\uDC74)\uDB40\uDC7F|\u200D\u2620\uFE0F)|\uD83D\uDC69\u200D\uD83D\uDC69\u200D(?:\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67]))|\uD83D\uDC68(?:\u200D(?:\u2764\uFE0F\u200D(?:\uD83D\uDC8B\u200D)?\uD83D\uDC68|(?:\uD83D[\uDC68\uDC69])\u200D(?:\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67]))|\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDB0-\uDDB3])|(?:\uD83C[\uDFFB-\uDFFF])\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDB0-\uDDB3]))|\uD83D\uDC69\u200D(?:\u2764\uFE0F\u200D(?:\uD83D\uDC8B\u200D(?:\uD83D[\uDC68\uDC69])|\uD83D[\uDC68\uDC69])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDB0-\uDDB3])|\uD83D\uDC69\u200D\uD83D\uDC66\u200D\uD83D\uDC66|(?:\uD83D\uDC41\uFE0F\u200D\uD83D\uDDE8|\uD83D\uDC69(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2695\u2696\u2708]|\uD83D\uDC68(?:(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2695\u2696\u2708]|\u200D[\u2695\u2696\u2708])|(?:(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)\uFE0F|\uD83D\uDC6F|\uD83E[\uDD3C\uDDDE\uDDDF])\u200D[\u2640\u2642]|(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2640\u2642]|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3D\uDD3E\uDDB8\uDDB9\uDDD6-\uDDDD])(?:(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2640\u2642]|\u200D[\u2640\u2642])|\uD83D\uDC69\u200D[\u2695\u2696\u2708])\uFE0F|\uD83D\uDC69\u200D\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|\uD83D\uDC69\u200D\uD83D\uDC69\u200D(?:\uD83D[\uDC66\uDC67])|\uD83D\uDC68(?:\u200D(?:(?:\uD83D[\uDC68\uDC69])\u200D(?:\uD83D[\uDC66\uDC67])|\uD83D[\uDC66\uDC67])|\uD83C[\uDFFB-\uDFFF])|\uD83C\uDFF3\uFE0F\u200D\uD83C\uDF08|\uD83D\uDC69\u200D\uD83D\uDC67|\uD83D\uDC69(?:\uD83C[\uDFFB-\uDFFF])\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDB0-\uDDB3])|\uD83D\uDC69\u200D\uD83D\uDC66|\uD83C\uDDF6\uD83C\uDDE6|\uD83C\uDDFD\uD83C\uDDF0|\uD83C\uDDF4\uD83C\uDDF2|\uD83D\uDC69(?:\uD83C[\uDFFB-\uDFFF])|\uD83C\uDDED(?:\uD83C[\uDDF0\uDDF2\uDDF3\uDDF7\uDDF9\uDDFA])|\uD83C\uDDEC(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEE\uDDF1-\uDDF3\uDDF5-\uDDFA\uDDFC\uDDFE])|\uD83C\uDDEA(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDED\uDDF7-\uDDFA])|\uD83C\uDDE8(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDEE\uDDF0-\uDDF5\uDDF7\uDDFA-\uDDFF])|\uD83C\uDDF2(?:\uD83C[\uDDE6\uDDE8-\uDDED\uDDF0-\uDDFF])|\uD83C\uDDF3(?:\uD83C[\uDDE6\uDDE8\uDDEA-\uDDEC\uDDEE\uDDF1\uDDF4\uDDF5\uDDF7\uDDFA\uDDFF])|\uD83C\uDDFC(?:\uD83C[\uDDEB\uDDF8])|\uD83C\uDDFA(?:\uD83C[\uDDE6\uDDEC\uDDF2\uDDF3\uDDF8\uDDFE\uDDFF])|\uD83C\uDDF0(?:\uD83C[\uDDEA\uDDEC-\uDDEE\uDDF2\uDDF3\uDDF5\uDDF7\uDDFC\uDDFE\uDDFF])|\uD83C\uDDEF(?:\uD83C[\uDDEA\uDDF2\uDDF4\uDDF5])|\uD83C\uDDF8(?:\uD83C[\uDDE6-\uDDEA\uDDEC-\uDDF4\uDDF7-\uDDF9\uDDFB\uDDFD-\uDDFF])|\uD83C\uDDEE(?:\uD83C[\uDDE8-\uDDEA\uDDF1-\uDDF4\uDDF6-\uDDF9])|\uD83C\uDDFF(?:\uD83C[\uDDE6\uDDF2\uDDFC])|\uD83C\uDDEB(?:\uD83C[\uDDEE-\uDDF0\uDDF2\uDDF4\uDDF7])|\uD83C\uDDF5(?:\uD83C[\uDDE6\uDDEA-\uDDED\uDDF0-\uDDF3\uDDF7-\uDDF9\uDDFC\uDDFE])|\uD83C\uDDE9(?:\uD83C[\uDDEA\uDDEC\uDDEF\uDDF0\uDDF2\uDDF4\uDDFF])|\uD83C\uDDF9(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDED\uDDEF-\uDDF4\uDDF7\uDDF9\uDDFB\uDDFC\uDDFF])|\uD83C\uDDE7(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEF\uDDF1-\uDDF4\uDDF6-\uDDF9\uDDFB\uDDFC\uDDFE\uDDFF])|[#\*0-9]\uFE0F\u20E3|\uD83C\uDDF1(?:\uD83C[\uDDE6-\uDDE8\uDDEE\uDDF0\uDDF7-\uDDFB\uDDFE])|\uD83C\uDDE6(?:\uD83C[\uDDE8-\uDDEC\uDDEE\uDDF1\uDDF2\uDDF4\uDDF6-\uDDFA\uDDFC\uDDFD\uDDFF])|\uD83C\uDDF7(?:\uD83C[\uDDEA\uDDF4\uDDF8\uDDFA\uDDFC])|\uD83C\uDDFB(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDEE\uDDF3\uDDFA])|\uD83C\uDDFE(?:\uD83C[\uDDEA\uDDF9])|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3D\uDD3E\uDDB8\uDDB9\uDDD6-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])|(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)(?:\uD83C[\uDFFB-\uDFFF])|(?:[\u261D\u270A-\u270D]|\uD83C[\uDF85\uDFC2\uDFC7]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66\uDC67\uDC70\uDC72\uDC74-\uDC76\uDC78\uDC7C\uDC83\uDC85\uDCAA\uDD74\uDD7A\uDD90\uDD95\uDD96\uDE4C\uDE4F\uDEC0\uDECC]|\uD83E[\uDD18-\uDD1C\uDD1E\uDD1F\uDD30-\uDD36\uDDB5\uDDB6\uDDD1-\uDDD5])(?:\uD83C[\uDFFB-\uDFFF])|(?:[\u231A\u231B\u23E9-\u23EC\u23F0\u23F3\u25FD\u25FE\u2614\u2615\u2648-\u2653\u267F\u2693\u26A1\u26AA\u26AB\u26BD\u26BE\u26C4\u26C5\u26CE\u26D4\u26EA\u26F2\u26F3\u26F5\u26FA\u26FD\u2705\u270A\u270B\u2728\u274C\u274E\u2753-\u2755\u2757\u2795-\u2797\u27B0\u27BF\u2B1B\u2B1C\u2B50\u2B55]|\uD83C[\uDC04\uDCCF\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE1A\uDE2F\uDE32-\uDE36\uDE38-\uDE3A\uDE50\uDE51\uDF00-\uDF20\uDF2D-\uDF35\uDF37-\uDF7C\uDF7E-\uDF93\uDFA0-\uDFCA\uDFCF-\uDFD3\uDFE0-\uDFF0\uDFF4\uDFF8-\uDFFF]|\uD83D[\uDC00-\uDC3E\uDC40\uDC42-\uDCFC\uDCFF-\uDD3D\uDD4B-\uDD4E\uDD50-\uDD67\uDD7A\uDD95\uDD96\uDDA4\uDDFB-\uDE4F\uDE80-\uDEC5\uDECC\uDED0-\uDED2\uDEEB\uDEEC\uDEF4-\uDEF9]|\uD83E[\uDD10-\uDD3A\uDD3C-\uDD3E\uDD40-\uDD45\uDD47-\uDD70\uDD73-\uDD76\uDD7A\uDD7C-\uDDA2\uDDB0-\uDDB9\uDDC0-\uDDC2\uDDD0-\uDDFF])|(?:[#*0-9\xA9\xAE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u23CF\u23E9-\u23F3\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB-\u25FE\u2600-\u2604\u260E\u2611\u2614\u2615\u2618\u261D\u2620\u2622\u2623\u2626\u262A\u262E\u262F\u2638-\u263A\u2640\u2642\u2648-\u2653\u265F\u2660\u2663\u2665\u2666\u2668\u267B\u267E\u267F\u2692-\u2697\u2699\u269B\u269C\u26A0\u26A1\u26AA\u26AB\u26B0\u26B1\u26BD\u26BE\u26C4\u26C5\u26C8\u26CE\u26CF\u26D1\u26D3\u26D4\u26E9\u26EA\u26F0-\u26F5\u26F7-\u26FA\u26FD\u2702\u2705\u2708-\u270D\u270F\u2712\u2714\u2716\u271D\u2721\u2728\u2733\u2734\u2744\u2747\u274C\u274E\u2753-\u2755\u2757\u2763\u2764\u2795-\u2797\u27A1\u27B0\u27BF\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B50\u2B55\u3030\u303D\u3297\u3299]|\uD83C[\uDC04\uDCCF\uDD70\uDD71\uDD7E\uDD7F\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE02\uDE1A\uDE2F\uDE32-\uDE3A\uDE50\uDE51\uDF00-\uDF21\uDF24-\uDF93\uDF96\uDF97\uDF99-\uDF9B\uDF9E-\uDFF0\uDFF3-\uDFF5\uDFF7-\uDFFF]|\uD83D[\uDC00-\uDCFD\uDCFF-\uDD3D\uDD49-\uDD4E\uDD50-\uDD67\uDD6F\uDD70\uDD73-\uDD7A\uDD87\uDD8A-\uDD8D\uDD90\uDD95\uDD96\uDDA4\uDDA5\uDDA8\uDDB1\uDDB2\uDDBC\uDDC2-\uDDC4\uDDD1-\uDDD3\uDDDC-\uDDDE\uDDE1\uDDE3\uDDE8\uDDEF\uDDF3\uDDFA-\uDE4F\uDE80-\uDEC5\uDECB-\uDED2\uDEE0-\uDEE5\uDEE9\uDEEB\uDEEC\uDEF0\uDEF3-\uDEF9]|\uD83E[\uDD10-\uDD3A\uDD3C-\uDD3E\uDD40-\uDD45\uDD47-\uDD70\uDD73-\uDD76\uDD7A\uDD7C-\uDDA2\uDDB0-\uDDB9\uDDC0-\uDDC2\uDDD0-\uDDFF])\uFE0F|(?:[\u261D\u26F9\u270A-\u270D]|\uD83C[\uDF85\uDFC2-\uDFC4\uDFC7\uDFCA-\uDFCC]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66-\uDC69\uDC6E\uDC70-\uDC78\uDC7C\uDC81-\uDC83\uDC85-\uDC87\uDCAA\uDD74\uDD75\uDD7A\uDD90\uDD95\uDD96\uDE45-\uDE47\uDE4B-\uDE4F\uDEA3\uDEB4-\uDEB6\uDEC0\uDECC]|\uD83E[\uDD18-\uDD1C\uDD1E\uDD1F\uDD26\uDD30-\uDD39\uDD3D\uDD3E\uDDB5\uDDB6\uDDB8\uDDB9\uDDD1-\uDDDD])/g;

    return string.replace(regex, '');
  };

  const getDeviceId = async () => {
    try {
      const mydeviceId = await DeviceInfo.getUniqueId();
      setDeviceId(mydeviceId);
    } catch (error) {
      console.log('err');
    }
  };

  useEffect(() => {
    getDeviceId();
  }, []);

  const onLoginPress = () => {
    if (mobile.trim('') == '' && lemail.trim('') == '') {
      Toast('Please Enter Your Mobile Number Or Email Id');
    } else if (mobile.trim('') != '' && mobile.length < 10) {
      Toast('Please Enter Vaild Mobile Number');
    } else if (lemail.trim('') != '' && EmailReg.test(lemail) === false) {
      Toast('Please Enter Vaild Email Id');
    } else if (lpass == '') {
      Toast('Please Enter Your Password');
    } else {
      let objEmail = {
        email: lemail,
        password: lpass,
        device_id: deviceId,
        device_token: FCMtoken,
        device_type: Platform.OS,
        // referral_code: rfcode,
      };
      let objPhone = {
        mobile_number: mobile,
        password: lpass,
        device_id: deviceId,
        device_token: FCMtoken,
        device_type: Platform.OS,
        // referral_code: rfcode,
      };

      IsInternetConnected()
        .then(() => {
          dispatch(loginRequest(type == 1 ? objEmail : objPhone));
        })
        .catch(() => {
          Toast('Network connection problem');
        });
    }
  };

  const onSignUpPress = () => {
    if (name.trim('') == '') {
      Toast('Please Enter Your Name');
    } else if (phone.trim('') == '') {
      Toast('Please Enter Your Mobile Number');
    } else if (phone.length < 10) {
      Toast('Mobile Number should be 10 Digit Number.');
    } else if (email.trim('') == '') {
      Toast('Please Enter Your Email Id');
    } else if (EmailReg.test(email) === false) {
      Toast('Please Enter Valid Email Id');
    } else if (pass.trim('') == '') {
      Toast('Please Enter Your Password');
    } else if (pass?.trim('').length < 8) {
      Toast('The Password must have at least 8 Character');
    } else if (repass.trim('') == '') {
      Toast('Please Re-enter Your Password');
    } else if (pass != repass) {
      Toast('Re-entered Password is not matched');
    } else if (check == false) {
      Toast('Please Check Terms and Condition');
    } else {
      let obj = {
        first_name: name,
        mobile_number: Number(phone),
        email: email,
        password: pass,
        password_confirmation: repass,
        device_id: deviceId,
        device_token: FCMtoken,
        device_type: Platform.OS,
        referral_code: rfcode,
      };
      IsInternetConnected()
        .then(() => {
          dispatch(registrationRequest(obj));
        })
        .catch(() => {
          Toast('Network connection problem');
        });
    }
  };

  // console.log('142', FCMtoken);
  return (
    <SafeAreaView style={styles.container}>
      <Loader visible={loading} />
      {/* <KeyboardAvoidingView style={{flex: 1}}>
        <ScrollView style={{flex: 1}} showsVerticalScrollIndicator={false}> */}
      <KeyboardAwareScrollView
        style={{flex: 1}}
        showsVerticalScrollIndicator={false}
        enableOnAndroid={true}
        extraScrollHeight={20}>
        <Image source={IMAGES.AuthTopImg} style={styles.icon} />
        <View
          style={{
            paddingHorizontal: normalize(30),
            width: '100%',
            marginTop: normalize(-40),
          }}>
          <View style={styles.authcon}>
            <View style={styles.faj}>
              <TouchableOpacity style={styles.tab} onPress={() => setTab(0)}>
                <Text
                  style={{
                    ...styles.txtm16,
                    color: tab == 0 ? COLORS.black : COLORS.inactiveTab,
                  }}>
                  Sign In
                </Text>
                <View
                  style={{
                    ...styles.indicator,
                    backgroundColor: tab == 0 ? COLORS.red : COLORS.white,
                  }}
                />
              </TouchableOpacity>

              <TouchableOpacity style={styles.tab} onPress={() => setTab(1)}>
                <Text
                  style={{
                    ...styles.txtm16,
                    color: tab == 1 ? COLORS.black : COLORS.inactiveTab,
                  }}>
                  Sign Up
                </Text>
                <View
                  style={{
                    ...styles.indicator,
                    backgroundColor: tab == 1 ? COLORS.red : COLORS.white,
                  }}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.line} />

            {tab == 0 && (
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-around',
                  marginVertical: normalize(15),
                }}>
                <TouchableOpacity
                  style={{...styles.fa}}
                  onPress={() => setType(0)}>
                  <View style={styles.circle}>
                    {type == 0 && <View style={styles.circleInner} />}
                  </View>

                  <Text style={{...styles.txtr13n}}>With Phone</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={{...styles.fa}}
                  onPress={() => setType(1)}>
                  <View style={styles.circle}>
                    {type == 1 && <View style={styles.circleInner} />}
                  </View>

                  <Text style={{...styles.txtr13n}}>With Email</Text>
                </TouchableOpacity>
              </View>
            )}

            {tab == 1 && (
              <>
                <TextInput
                  placeholder="Enter your Name"
                  placeholderTextColor={COLORS.inactiveTab}
                  // keyboardType="default"
                  // keyboardType={
                  //   Platform.OS == 'ios' ? 'ascii-capable' : 'email-address'
                  // }
                  style={styles.einput}
                  value={removeEmojis(name)}
                  onChangeText={e => setName(e)}
                />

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
                  <Text
                    style={{...styles.txtr, marginHorizontal: normalize(8)}}>
                    +91
                  </Text>

                  <TextInput
                    placeholder="Mobile Number"
                    placeholderTextColor={COLORS.inactiveTab}
                    style={{...styles.input}}
                    maxLength={10}
                    value={phone}
                    onChangeText={e => {
                      // const validated = e.match(/^(\d*\.{0,1}\d{0,2}$)/);
                      // if (validated) {
                      //   setPhone(e);
                      // }
                      const decimalRegex = /^[0-9]*$/;
                      if (decimalRegex.test(e)) {
                        setPhone(e);
                      }
                    }}
                    keyboardType="numeric"
                  />
                </View>

                <TextInput
                  placeholder="Enter email Id"
                  placeholderTextColor={COLORS.inactiveTab}
                  keyboardType="email-address"
                  style={styles.einput}
                  value={email}
                  onChangeText={e => setEmail(e)}
                />

                {/* <TextInput
                    placeholder="Create Password"
                    placeholderTextColor={COLORS.inactiveTab}
                    keyboardType="default"
                    style={styles.einput}
                    value={pass}
                    onChangeText={e => setPass(e)}
                  />

                  <TextInput
                    placeholder="Re-enter Password"
                    placeholderTextColor={COLORS.inactiveTab}
                    keyboardType="default"
                    style={styles.einput}
                    value={repass}
                    onChangeText={e => setRePass(e)}
                  /> */}

                <View style={styles.inputCon}>
                  <TextInput
                    placeholder="Create Password"
                    placeholderTextColor={COLORS.inactiveTab}
                    // keyboardType="default"
                    // keyboardType={
                    //   Platform.OS == 'ios' ? 'ascii-capable' : 'email-address'
                    // }
                    secureTextEntry={nshow}
                    style={styles.pinput}
                    value={removeEmojis(pass)}
                    onChangeText={e => setPass(e)}
                  />
                  <TouchableOpacity onPress={() => setNShow(!nshow)}>
                    <Image
                      source={nshow ? ICONS.HideEye : ICONS.ShowEye}
                      style={styles.eye}
                    />
                  </TouchableOpacity>
                </View>

                <View style={styles.inputCon}>
                  <TextInput
                    placeholder="Re-enter Password"
                    placeholderTextColor={COLORS.inactiveTab}
                    // keyboardType="default"
                    // keyboardType={
                    //   Platform.OS == 'ios' ? 'ascii-capable' : 'email-address'
                    // }
                    secureTextEntry={cshow}
                    style={styles.pinput}
                    value={removeEmojis(repass)}
                    onChangeText={e => setRePass(e)}
                  />
                  <TouchableOpacity onPress={() => setCShow(!cshow)}>
                    <Image
                      source={cshow ? ICONS.HideEye : ICONS.ShowEye}
                      style={styles.eye}
                    />
                  </TouchableOpacity>
                </View>
                <TextInput
                  placeholder="Enter Referral Code (Optional)"
                  placeholderTextColor={COLORS.inactiveTab}
                  // keyboardType="default"
                  keyboardType={
                    Platform.OS == 'ios' ? 'ascii-capable' : 'email-address'
                  }
                  style={styles.einput}
                  value={rfcode}
                  onChangeText={e => setRfcode(e)}
                />
                <View
                  style={{
                    ...styles.fa,
                    marginHorizontal: normalize(20),
                    marginVertical: normalize(15),
                  }}>
                  <TouchableOpacity
                    onPress={() => setCheck(!check)}
                    style={{
                      ...styles.checkCon,
                      backgroundColor: check ? COLORS.yellow : COLORS.white,
                    }}>
                    {check && (
                      <Image
                        source={ICONS.check}
                        style={{
                          height: normalize(10),
                          width: normalize(10),
                          tintColor: COLORS.white,
                        }}
                      />
                    )}
                  </TouchableOpacity>
                  <Text
                    onPress={() => navigate('Terms')}
                    style={{...styles.txtr}}>
                    Terms and Conditions | Privacy Policy
                  </Text>
                </View>

                <TouchableOpacity
                  style={styles.btn}
                  onPress={
                    () => onSignUpPress()
                    // navigate('BottomTab')
                  }>
                  <Text style={styles.btntxt}>Create Account</Text>
                </TouchableOpacity>
              </>
            )}

            {tab == 0 && (
              <>
                {type == 0 && (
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
                    <Text
                      style={{...styles.txtr, marginHorizontal: normalize(8)}}>
                      +91
                    </Text>

                    <TextInput
                      placeholder="Mobile Number"
                      placeholderTextColor={COLORS.inactiveTab}
                      style={{...styles.input}}
                      maxLength={10}
                      value={mobile}
                      onChangeText={e => {
                        const decimalRegex = /^[0-9]*$/;
                        if (decimalRegex.test(e)) {
                          setMobile(e);
                        }
                      }}
                      keyboardType="numeric"
                    />
                  </View>
                )}

                {/* <Text
                  style={{
                    ...styles.txtr,
                    textAlign: 'center',
                    marginTop: normalize(14),
                  }}>
                  or
                </Text> */}

                {type == 1 && (
                  <TextInput
                    placeholder="Enter email Id"
                    placeholderTextColor={COLORS.inactiveTab}
                    keyboardType="email-address"
                    style={styles.einput}
                    value={lemail}
                    onChangeText={e => setLEmail(e)}
                  />
                )}

                <View style={styles.inputCon}>
                  <TextInput
                    placeholder="Enter Password"
                    placeholderTextColor={COLORS.inactiveTab}
                    // keyboardType="default"
                    // keyboardType={
                    //   Platform.OS == 'ios' ? 'ascii-capable' : 'email-address'
                    // }
                    secureTextEntry={pshow}
                    style={styles.pinput}
                    value={removeEmojis(lpass)}
                    onChangeText={e => setLPass(e)}
                  />
                  <TouchableOpacity onPress={() => setPShow(!pshow)}>
                    <Image
                      source={pshow ? ICONS.HideEye : ICONS.ShowEye}
                      style={styles.eye}
                    />
                  </TouchableOpacity>
                </View>

                <Text
                  onPress={() => navigate('ForgotPassword')}
                  style={{
                    ...styles.txtr,
                    color: COLORS.red,
                    textAlign: 'right',
                    marginTop: normalize(10),
                    marginHorizontal: normalize(20),
                  }}>
                  Forgot password ?
                </Text>

                <TouchableOpacity
                  style={styles.btn}
                  onPress={() => onLoginPress()}>
                  <Text style={styles.btntxt}>Next</Text>
                </TouchableOpacity>
              </>
            )}
          </View>

          {tab == 1 ? (
            <Text style={{...styles.txtr, marginVertical: normalize(20)}}>
              Already have account.{' '}
              <Text
                onPress={() => setTab(0)}
                style={{...styles.txtr, color: COLORS.red}}>
                SIGN IN
              </Text>
            </Text>
          ) : (
            <Text style={{...styles.txtr, marginVertical: normalize(20)}}>
              Don't have account.{' '}
              <Text
                onPress={() => setTab(1)}
                style={{...styles.txtr, color: COLORS.red}}>
                SIGN UP
              </Text>
            </Text>
          )}
        </View>
      </KeyboardAwareScrollView>
      {/* </ScrollView>
      </KeyboardAvoidingView> */}
    </SafeAreaView>
  );
};

export default SignIn;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  circle: {
    height: normalize(18),
    width: normalize(18),
    borderRadius: normalize(100),
    borderWidth: normalize(1.5),
    borderColor: COLORS.yellow,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: normalize(10),
  },
  circleInner: {
    height: normalize(10),
    width: normalize(10),
    borderRadius: normalize(100),
    backgroundColor: COLORS.yellow,
  },

  checkCon: {
    height: normalize(17),
    width: normalize(17),
    borderRadius: normalize(4),
    borderWidth: normalize(1),
    borderColor: COLORS.inactive,
    marginRight: normalize(10),

    justifyContent: 'center',
    alignItems: 'center',
  },
  fa: {flexDirection: 'row', alignItems: 'center'},
  icon: {
    height: normalize(200),
    width: '100%',
    resizeMode: 'stretch',
    marginTop: normalize(50),
  },
  fbicon: {
    height: normalize(16),
    width: normalize(12),
    tintColor: COLORS.white,
    marginHorizontal: normalize(5),
  },

  txtb: {
    fontFamily: FONTS.Bold,
    fontSize: normalize(20),
    color: COLORS.black,
    marginBottom: normalize(5),
  },
  txtr: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(10),
    color: 'rgba(0, 0, 0, 0.5)',
    textAlign: 'center',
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
  txtr13n: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(13),
    color: COLORS.black,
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
  locArrow: {
    height: normalize(18),
    width: normalize(18),
    resizeMode: 'contain',
    marginRight: normalize(10),
  },
  btn: {
    height: normalize(40),
    width: '85%',
    borderRadius: normalize(8),
    backgroundColor: COLORS.yellow,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: normalize(20),
  },
  fbbtn: {
    height: normalize(40),
    width: '100%',
    borderRadius: normalize(8),
    backgroundColor: '#2672CB',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: normalize(20),
  },
  txtm16: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(16),
    color: COLORS.black,
  },
  indicator: {
    height: normalize(4.5),
    width: normalize(34),
    borderRadius: normalize(2),
    marginTop: normalize(3),
  },
  faj: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tab: {width: '50%', justifyContent: 'center', alignItems: 'center'},
  line: {
    width: '100%',
    backgroundColor: COLORS.inactive,
    height: normalize(1),
    marginTop: normalize(20),
    // marginBottom: normalize(30),
  },
  authcon: {
    width: '100%',
    paddingTop: normalize(10),
    paddingBottom: normalize(30),
    backgroundColor: COLORS.white,
    shadowColor: 'rgba(0,0,0,0.5)',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.34,
    shadowRadius: 5.27,
    elevation: 9,
    borderRadius: normalize(8),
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
  einput: {
    height: normalize(40),
    borderWidth: normalize(1),
    borderRadius: normalize(8),
    borderColor: COLORS.inactive,
    marginHorizontal: normalize(20),
    paddingHorizontal: normalize(10),
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.black,
    marginTop: normalize(14),
  },
  input: {
    height: normalize(40),
    paddingHorizontal: normalize(10),
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.black,
    width: '60%',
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
    marginHorizontal: normalize(20),
    paddingHorizontal: normalize(10),
    marginTop: normalize(14),
  },
  btntxt: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12.5),
    color: COLORS.white,
  },

  inputCon: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: normalize(14),
    height: normalize(40),
    borderWidth: normalize(1),
    borderRadius: normalize(8),
    borderColor: COLORS.inactive,
    marginHorizontal: normalize(20),
    paddingHorizontal: normalize(10),
  },
  eye: {
    height: normalize(18),
    width: normalize(18),
    resizeMode: 'contain',
  },
  pinput: {
    height: normalize(40),
    // paddingHorizontal: normalize(10),
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.black,
    width: '90%',
  },
});
