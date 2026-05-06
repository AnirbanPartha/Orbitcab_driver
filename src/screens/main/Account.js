import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useCallback} from 'react';
import {COLORS, FONTS, ICONS, IMAGES} from '../../themes/Themes';
import normalize from '../../utils/helpers/normalize';
import {navigate} from '../../utils/helpers/RootNaivgation';
import {useDispatch, useSelector} from 'react-redux';
import IsInternetConnected from '../../utils/helpers/IsInternetConnected';
import {logOutRequest} from '../../redux/reducer/AuthReducer';
import Toast from '../../utils/helpers/Toast';
import Loader from '../../utils/helpers/Loader';
import {useFocusEffect} from '@react-navigation/native';
import {
  getUserDetailRequest,
  setNotificationId,
} from '../../redux/reducer/ProfileReducer';
import { SafeAreaView } from 'react-native-safe-area-context';

const Account = () => {
  const dispatch = useDispatch();
  const {getUserDetailRes} = useSelector(e => e.ProfileReducer);
  const {loading} = useSelector(e => e.AuthReducer);

  // console.log('getUserDetailRes', getUserDetailRes);

  const List = [
    {
      name: 'Notifications',
      nav: 'Notification',
    },
    {
      name: 'Manage Vehicles',
      nav: 'ManageVehicles',
    },
    {
      name: 'Language',
      nav: 'SelectLanguage',
    },
    {
      name: 'Bank Details',
      nav: 'BankDetails',
    },
    {
      name: 'Manage Documents',
      nav: 'UploadDocument',
    },
    // {
    //   name: 'Clear cache',
    //   nav: '',
    // },
    {
      name: 'Terms & Privacy Policy',
      nav: 'Terms',
    },
    {
      name: 'Contact us',
      nav: 'ContactUs',
    },
    {
      name: 'Referral Option',
      nav: 'Refer',
    },
  ];

  const onLogoutPress = () => {
    IsInternetConnected()
      .then(() => {
        dispatch(logOutRequest());
      })
      .catch(() => {
        Toast('Network connection problem');
      });
  };

  useFocusEffect(
    useCallback(() => {
      IsInternetConnected()
        .then(() => {
          dispatch(getUserDetailRequest());
          dispatch(setNotificationId([]));
        })
        .catch(() => {
          Toast('Network connection problem');
        });
    }, []),
  );

  return (
    <SafeAreaView style={styles.mainCon}>
      <Loader visible={loading} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.txtMB}>Account</Text>

        <TouchableOpacity
          onPress={() => navigate('EditAccount')}
          style={{
            ...styles.listCon,
            borderTopWidth: normalize(1),
            borderTopColor: '#EFEFF4',
            marginBottom: normalize(10),
            marginTop: normalize(25),
          }}>
          <View style={styles.fa}>
            <Image
              style={styles.profilePic}
              source={{uri: getUserDetailRes?.profile_picture}}
            />
            <View style={{width: '70%'}}>
              <Text
                numberOfLines={2}
                style={{
                  ...styles.txtRB12,
                  fontSize: normalize(14),
                }}>
                {getUserDetailRes?.full_name}
              </Text>

              <View style={{flexDirection: 'row',marginTop:normalize(4)}}>
                <Image
                  source={ICONS.activeStar}
                  style={{
                    height: normalize(12),
                    width: normalize(12),
                    resizeMode: 'contain',
                    marginRight: normalize(4),
                    marginTop: normalize(2),
                  }}
                />
                <Text style={{...styles.txtSB10}}>
                  {getUserDetailRes?.rating}/5
                </Text>
              </View>
            </View>
          </View>

          <Image style={styles.arr} source={ICONS.BackIcon} />
        </TouchableOpacity>

        <View>
          {List.map((item, index) => {
            return (
              <TouchableOpacity
                key={index}
                onPress={() => {
                  // index == 0 ||
                  // index == 1 ||
                  // index == 2 ||
                  // index == 3 ||
                  // index == 4 ||
                  // index == 7
                  //   ? navigate(item?.nav)
                  //   : console.log('123');
                  navigate(item?.nav);
                }}
                style={{
                  ...styles.listCon,
                  marginBottom: index == 4 && normalize(10),
                }}>
                <Text style={styles.txtRB12}>{item?.name}</Text>
                <Image style={styles.arr} source={ICONS.BackIcon} />
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity
          onPress={() => onLogoutPress()}
          style={{
            ...styles.listCon,
            justifyContent: 'center',
            marginTop: normalize(50),
          }}>
          <Text style={styles.txtRB12}>Log out</Text>
        </TouchableOpacity>

        {/* <Text
          style={{
            ...styles.txtRB12,
            marginVertical: normalize(16),
            textAlign: 'center',
          }}>
          Your Referral Code - 123445
        </Text> */}
        <View style={{height: normalize(40)}} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default Account;

const styles = StyleSheet.create({
  mainCon: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingTop: normalize(30),
  },
  fa: {flexDirection: 'row', alignItems: 'center'},
  txtMB: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(15),
    color: '#262628',
    textAlign: 'center',
  },
  listCon: {
    backgroundColor: '#F9F9F9',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: normalize(18),
    paddingVertical: normalize(9),
    borderBottomWidth: normalize(1),
    borderBottomColor: '#EFEFF4',
  },
  arr: {
    height: normalize(12),
    width: normalize(9),
    resizeMode: 'contain',
    transform: [{rotate: '180deg'}],
    marginLeft: normalize(8),
    tintColor: COLORS.inactiveTab,
  },
  txtRB12: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: '#262628',
  },
  txtSB10: {
    fontFamily: FONTS.SemiBold,
    fontSize: normalize(12),
    color: '#262628',
    // lineHeight: normalize(12),
  },
  profilePic: {
    height: normalize(55),
    width: normalize(55),
    borderRadius: normalize(100),
    marginRight: normalize(10),
  },
});
