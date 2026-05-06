import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect} from 'react';
import {COLORS, FONTS, ICONS} from '../../themes/Themes';
import {goBack} from '../../utils/helpers/RootNaivgation';
import normalize from '../../utils/helpers/normalize';
import IsInternetConnected from '../../utils/helpers/IsInternetConnected';
import {
  deleteNotificationsRequest,
  getLanguagesRequest,
  getNotificationsRequest,
  readNotificationsRequest,
  setNotificationId,
} from '../../redux/reducer/ProfileReducer';
import Toast from '../../utils/helpers/Toast';
import {useDispatch, useSelector} from 'react-redux';
import Loader from '../../utils/helpers/Loader';
import { SafeAreaView } from 'react-native-safe-area-context';
var status = '';

const Notification = () => {
  const dispatch = useDispatch();
  const {getNotificationsRes, isProLoading, setNotificationIdRes, isNSuc} =
    useSelector(e => e.ProfileReducer);
  const ProfileReducer = useSelector(state => state.ProfileReducer);
  const data = [
    {
      title: 'System',
      des: 'Your booking #1234 has been success',
      id: 1,
    },
    {
      title: 'Promotion',
      des: 'Invite friends - Get 3 coupons each!',
      id: 2,
    },
    {
      title: 'Promotion',
      des: 'Invite friends - Get 3 coupons each!',
      id: 3,
    },

    {
      title: 'System',
      des: 'Your booking #1205 has been cancelled',
      id: 4,
    },
    {
      title: 'System',
      des: 'Thank you! Your transaction is completed',
      id: 5,
    },
    {
      title: 'Promotion',
      des: 'Invite friends - Get 3 coupons each!',
      id: 7,
    },
  ];

  useEffect(() => {
    IsInternetConnected()
      .then(() => {
        dispatch(getNotificationsRequest());
        dispatch(readNotificationsRequest());
      })
      .catch(() => {
        Toast('Network connection problem');
      });
  }, []);

  const onDeletePress = () => {
    if (setNotificationIdRes?.length < 1) {
      Toast('Please Select a Notification');
    } else
      IsInternetConnected()
        .then(() => {
          dispatch(deleteNotificationsRequest({id: setNotificationIdRes}));
        })
        .catch(() => {
          Toast('Network connection problem');
        });
  };

  // const onLongPress = () => {
  //   console.log('1234567890');
  // };
  // console.log('setNotificationIdRes', setNotificationIdRes);
  // useEffect(() => {
  //   dispatch(setNotificationId([]));
  //   dispatch(getNotificationsRequest());
  // }, [isNSuc]);

  if (status == '' || ProfileReducer.profile_status != status) {
    switch (ProfileReducer.profile_status) {
      case 'Profile/deleteNotificationsRequest':
        // status = ProfileReducer.status;
        break;
      case 'Profile/deleteNotificationsSuccess':
        // status = ProfileReducer.status;
        dispatch(setNotificationId([]));
        dispatch(getNotificationsRequest());
        break;
      case 'Profile/deleteNotificationsFailure':
        // status = ProfileReducer.status;
        break;
    }
  }

  console.log('111',ProfileReducer.profile_status);

  return (
    <SafeAreaView style={styles.mainCon}>
      <Loader visible={isProLoading} />
      <View style={styles.headerCon}>
        <TouchableOpacity onPress={() => goBack()}>
          <Image style={styles.dropdown} source={ICONS.BackIcon} />
        </TouchableOpacity>
        <Text style={styles.txtMB}>Notification</Text>

        <TouchableOpacity onPress={() => onDeletePress()}>
          {setNotificationIdRes?.length > 0 && (
            <Image style={styles.DeleteIcon} source={ICONS.Delete} />
          )}
        </TouchableOpacity>
      </View>

      <View>
        <FlatList
          bounces={false}
          // data={data}
          data={getNotificationsRes}
          showsVerticalScrollIndicator={false}
          renderItem={({item, index}) => {
            let isSelect =
              setNotificationIdRes?.filter(i => i == item.id).length > 0;

            return (
              <TouchableOpacity
                style={styles.fa}
                onPress={() => {
                  if (isSelect) {
                    let ind = setNotificationIdRes.indexOf(item?.id);
                    let nArr = setNotificationIdRes?.map(e => e);
                    nArr.splice(ind, 1);
                    dispatch(setNotificationId(nArr));
                    // setAdd(prev => prev.filter(i => i != item.id));
                  } else {
                    // setAdd(prev => [...prev, item?.id]);
                    let nArr = setNotificationIdRes?.map(e => e);
                    nArr.push(item?.id);
                    dispatch(setNotificationId(nArr));
                  }
                }}>
                <View style={styles.iconcircle}>
                  {/* <TouchableOpacity
                    // onLongPress={() => onLongPress()}
                    > */}
                  {isSelect ? (
                    <View style={styles.iconcircle2}>
                      <Image style={styles.CheckIcon} source={ICONS.check} />
                    </View>
                  ) : (
                    <Image style={styles.logo} source={ICONS.Logo} />
                  )}
                  {/* </TouchableOpacity> */}
                </View>

                <View style={{width: '80%'}}>
                  <Text numberOfLines={1} style={styles.txtRB12}>
                    {item?.title}
                  </Text>
                  <Text numberOfLines={1} style={styles.txtRB12}>
                    {item?.description}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          }}
          ListFooterComponent={<View style={{height: normalize(100)}} />}
          ListEmptyComponent={<Text style={styles.notxt}>No Data Found</Text>}
        />
      </View>
    </SafeAreaView>
  );
};

export default Notification;

const styles = StyleSheet.create({
  mainCon: {
    flex: 1,
    backgroundColor: COLORS.white,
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
  DeleteIcon: {
    height: normalize(20),
    width: normalize(20),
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
  iconcircle2: {
    height: normalize(25),
    width: normalize(25),
    borderRadius: normalize(100),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#4252FF',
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
  CheckIcon: {
    height: normalize(10),
    width: normalize(10),
    resizeMode: 'center',
    tintColor: COLORS.white,
  },
  notxt: {
    alignSelf: 'center',
    marginTop: normalize(50),
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.black,
  },
  logo: {
    height: normalize(25),
    width: normalize(25),
    resizeMode: 'contain',
  },
});
