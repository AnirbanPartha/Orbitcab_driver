import {
 
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useMemo, useState} from 'react';
import {COLORS, FONTS, ICONS, IMAGES} from '../../themes/Themes';
import {goBack} from '../../utils/helpers/RootNaivgation';
import normalize from '../../utils/helpers/normalize';
import TextInputItem from '../../components/TextInputItem';
import Button from '../../components/Button';
import Header from '../../components/Header';
import {useDispatch, useSelector} from 'react-redux';
import IsInternetConnected from '../../utils/helpers/IsInternetConnected';
import Toast from '../../utils/helpers/Toast';
import {
  changePasswordRequest,
  sendUpdateRequest,
  updateProfileRequest,
} from '../../redux/reducer/ProfileReducer';
import Loader from '../../utils/helpers/Loader';
import CameraDropDown from '../../components/CameraDropDown';
import RNDateTimePicker from '@react-native-community/datetimepicker';
import moment from 'moment';
import { SafeAreaView } from 'react-native-safe-area-context';

const EditAccount = () => {
  const dispatch = useDispatch();
  const {getUserDetailRes, isProLoading} = useSelector(e => e.ProfileReducer);

  const [dateVisible, setDateVisible] = useState(false);
  const [cam, setCam] = useState(false);
  const [date, setDate] = useState('');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [oldps, setOldPs] = useState('');
  const [newps, setNewPs] = useState('');
  const [imgObj, setImgObj] = useState(null);

  const [pshow, setPShow] = useState(true);
  const [nshow, setNShow] = useState(true);

  const [edit, setEdit] = useState(false);
  const [edit1, setEdit1] = useState(false);

  useMemo(() => {
    setName(getUserDetailRes?.full_name);
    setEmail(getUserDetailRes?.email);
    setPhone(String(getUserDetailRes?.mobile_number));
    setImgObj({uri: getUserDetailRes?.profile_picture});
    setDate(!getUserDetailRes?.birthday ? "": getUserDetailRes?.birthday)
  }, []);

  // if (Object.keys(imgObj)?.length < 1) {
  //   Toast('Upload Your Profile Photot');
  // }

  const onPasswordUpdate = () => {
    if (oldps.trim('') == '') {
      Toast('Please Enter Your Old Password');
    } else if (newps.trim('') == '') {
      Toast('Please Enter Your New Password');
    } else if (newps.trim('').length < 8) {
      Toast('New Password must have at least 8 Character');
    } else if (newps == oldps) {
      Toast('Old Password Cannot Same as New Password');
    } else {
      let obj = {
        current_password: oldps,
        new_password: newps,
      };
      IsInternetConnected()
        .then(() => {
          dispatch(changePasswordRequest(obj));
        })
        .catch(() => {
          Toast('Network connection problem');
        });
    }
  };

  const onProfileUpdate = () => {
    if (name.trim('') == '') {
      Toast('Please Enter Your Name');
    } else if (phone.trim('') == '') {
      Toast('Please Enter Your Phone');
    } else if (date == new Date()|| date =="") {
      Toast('Please Enter Your Date of Birth');
    } else {
      let formData = new FormData();

      formData.append('first_name', name);
      // formData.append('mobile_number', phone);
      formData.append('birthday', moment(date).format('YYYY-MM-DD'));
      imgObj != null &&
        getUserDetailRes?.profile_picture !== imgObj?.uri &&
        formData.append('image', imgObj);

      IsInternetConnected()
        .then(() => {
          dispatch(updateProfileRequest(formData));
        })
        .catch(() => {
          Toast('Network connection issue');
        });
    }
  };

  const onUpdateRequest = () => {
    IsInternetConnected()
      .then(() => {
        dispatch(
          sendUpdateRequest({
            user_id: getUserDetailRes?.uuid,
            status: 2,
          }),
        );
      })
      .catch(() => {
        Toast('Network connection issue');
      });
  };

  console.log('120', getUserDetailRes?.is_profile_update, edit,getUserDetailRes);

  return (
    <SafeAreaView style={styles.mainCon}>
      <Loader visible={isProLoading} />
      <Header title={'Account'} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <KeyboardAvoidingView>
          <ImageBackground
            style={styles.profilePic}
            imageStyle={{borderRadius: 100}}
            source={{uri: imgObj?.uri}}>
            {getUserDetailRes?.is_profile_update == 1 && (
              <TouchableOpacity
                style={styles.EditCon}
                onPress={() => setCam(true)}>
                <Image style={styles.EditIcon} source={ICONS.Edit} />
              </TouchableOpacity>
            )}
          </ImageBackground>

          <View>
            <TextInputItem
              disable={true}
              title={'Name'}
              backgroundColor={'#F6F6F6'}
              placeholder={'Enter Your Name'}
              placeholderTextColor={COLORS.inactiveTab}
              borderRadius={normalize(8)}
              borderColor={COLORS.inactive}
              textColor={COLORS.black}
              fontFamily={FONTS.Regular}
              fontSize={normalize(12)}
              isRightIconVisible={
                getUserDetailRes?.is_profile_update == 1 ? true : false
              }
              rightIcon={ICONS.Edit}
              rightIconHeight={normalize(15)}
              rightIconWidth={normalize(15)}
              // onPressRight={() => {
              //   setEdit(true);
              // }}
              value={name}
              onChangeText={e => setName(e)}
              editable={getUserDetailRes?.is_profile_update == 1 ? true : false}
            />
            <TextInputItem
              disable={true}
              backgroundColor={'#F6F6F6'}
              title={'Email'}
              placeholder={'Enter Email Address'}
              placeholderTextColor={COLORS.inactiveTab}
              borderRadius={normalize(8)}
              borderColor={COLORS.inactive}
              textColor={COLORS.black}
              fontFamily={FONTS.Regular}
              fontSize={normalize(12)}
              editable={false}
              value={email}
              onChangeText={e => setEmail(e)}
            />

            <TextInputItem
              disable={true}
              title={'Phone number'}
              backgroundColor={'#F6F6F6'}
              maxLength={10}
              placeholder={'Enter Phone Number'}
              placeholderTextColor={COLORS.inactiveTab}
              borderRadius={normalize(8)}
              borderColor={COLORS.inactive}
              textColor={COLORS.black}
              fontFamily={FONTS.Regular}
              fontSize={normalize(12)}
              // isRightIconVisible={
              //   getUserDetailRes?.is_profile_update == 1 ? true : false
              // }
              // rightIcon={ICONS.Edit}
              // rightIconHeight={normalize(15)}
              // rightIconWidth={normalize(15)}
              value={phone}
              onChangeText={e => {
                const validated = e.match(/^(\d*\.{0,1}\d{0,0}$)/);
                if (validated) {
                  setPhone(e);
                }
              }}
              keyboardType="numeric"
              editable={false}
            />
            <TextInputItem
              disable={true}
              title={'Date of Birth'}
              backgroundColor={'#F6F6F6'}
              placeholder={'DD-MM-YYYY'}
              placeholderTextColor={COLORS.inactiveTab}
              borderRadius={normalize(8)}
              borderColor={COLORS.inactive}
              textColor={COLORS.black}
              fontFamily={FONTS.Regular}
              fontSize={normalize(12)}
              isRightIconVisible={
                getUserDetailRes?.is_profile_update == 1 ? true : false
              }
              rightIcon={ICONS.Calendar}
              rightIconHeight={normalize(15)}
              rightIconWidth={normalize(15)}
              editable={false}
              value={date ==""?"":moment(date).format('DD-MM-YYYY')}
              onPressRight={() => setDateVisible(true)}
              // onChangeText={e => setPhone(e)}
            />
            <Button
              // disable={getUserDetailRes?.is_profile_update == 2 ? true : false}
              title={
                getUserDetailRes?.is_profile_update == 0
                  ? 'Send Requset For Update Profile'
                  : getUserDetailRes?.is_profile_update == 2
                  ? 'Waiting for Orbit Cab Approval !!!'
                  : 'Update Profile'
              }
              onPress={() =>
                getUserDetailRes?.is_profile_update == 0
                  ? onUpdateRequest()
                  : getUserDetailRes?.is_profile_update == 2
                  ? Toast('Please Wait for Orbit Cab Approval !!!')
                  : onProfileUpdate()
              }
              style={{color: COLORS.white}}
              style1={{
                marginVertical: normalize(25),
                backgroundColor:
                  getUserDetailRes?.is_profile_update == 2
                    ? COLORS.orange
                    : COLORS.yellow,
              }}
            />

            <View style={styles.fa}>
              <Text style={styles.txtMB}>Update Password</Text>
              <View style={styles.line} />
            </View>

            <TextInputItem
              disable={true}
              title={'Current Password'}
              placeholder={'xxxxxxxxxx'}
              placeholderTextColor={COLORS.inactiveTab}
              borderRadius={normalize(8)}
              borderColor={COLORS.inactive}
              textColor={COLORS.black}
              fontFamily={FONTS.Regular}
              fontSize={normalize(12)}
              value={oldps}
              onChangeText={e => setOldPs(e)}
              isRightIconVisible
              secureTextEntry={pshow}
              rightIcon={pshow ? ICONS.HideEye : ICONS.ShowEye}
              rightIconHeight={normalize(15)}
              rightIconWidth={normalize(15)}
              onPressRight={() => {
                setPShow(!pshow);
              }}
            />
            <TextInputItem
              disable={true}
              title={'New Password'}
              placeholder={'xxxxxxxxxx'}
              placeholderTextColor={COLORS.inactiveTab}
              borderRadius={normalize(8)}
              borderColor={COLORS.inactive}
              textColor={COLORS.black}
              fontFamily={FONTS.Regular}
              fontSize={normalize(12)}
              value={newps}
              onChangeText={e => setNewPs(e)}
              isRightIconVisible
              secureTextEntry={nshow}
              rightIcon={nshow ? ICONS.HideEye : ICONS.ShowEye}
              rightIconHeight={normalize(15)}
              rightIconWidth={normalize(15)}
              onPressRight={() => {
                setNShow(!nshow);
              }}
            />

            <Button
              title={'Update Password'}
              onPress={() => onPasswordUpdate()}
              style={{color: COLORS.white}}
              style1={{marginVertical: normalize(25)}}
            />
          </View>
        </KeyboardAvoidingView>
      </ScrollView>

      <CameraDropDown
        visible={cam}
        onBackdropPress={() => setCam(false)}
        onPressCamera={val => setImgObj(val)}
        onPressGallery={val => setImgObj(val)}
      />
      {dateVisible && (
        <RNDateTimePicker
          display="calendar"
          value={date == '' ? new Date() : date}
          maximumDate={new Date()}
          // minimumDate={new Date()}
          onTouchCancel={() => {
            setDateVisible(false);
          }}
          onChange={(event, date) => {
            console.log(date);
            setDateVisible(false);
            setDate(date);
          }}
        />
      )}
    </SafeAreaView>
  );
};

export default EditAccount;

const styles = StyleSheet.create({
  mainCon: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: normalize(18),
  },
  headerCon: {
    marginTop: normalize(35),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: normalize(18),
  },
  txtMB: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(16),
    color: '#262628',
    textAlign: 'center',
  },
  dropdown: {
    height: normalize(18),
    width: normalize(12),
    resizeMode: 'contain',
  },
  EditIcon: {
    height: normalize(12),
    width: normalize(12),
    resizeMode: 'contain',
  },
  txtRB12: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: '#262628',
  },
  iconcircle: {
    height: normalize(45),
    width: normalize(45),
    borderRadius: normalize(100),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F1F1F1',
    marginRight: normalize(10),
  },
  fa: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: normalize(18),
    paddingVertical: normalize(16),
    overflow: 'hidden',
    borderBottomWidth: normalize(1),
    borderBlockColor: COLORS.inactive,
  },
  profilePic: {
    height: normalize(76),
    width: normalize(76),
    borderRadius: normalize(100),
    alignSelf: 'center',
    marginTop: normalize(24),
  },
  btn: {
    height: normalize(40),
    width: '80%',
    borderRadius: normalize(8),
    backgroundColor: COLORS.red,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginVertical: normalize(60),
  },
  line: {
    height: normalize(1),
    backgroundColor: '#70707050',
    width: '100%',
    marginLeft: normalize(10),
  },
  EditCon: {
    height: normalize(24),
    width: normalize(24),
    borderRadius: 100,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.27,
    shadowRadius: 4.65,
    elevation: 6,
    alignSelf: 'flex-end',
  },
});
