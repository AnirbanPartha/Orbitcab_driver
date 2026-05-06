import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useCallback} from 'react';
import {COLORS, FONTS, ICONS, IMAGES} from '../../../themes/Themes';
import normalize from '../../../utils/helpers/normalize';
import {navigate} from '../../../utils/helpers/RootNaivgation';
import {useFocusEffect} from '@react-navigation/native';
import IsInternetConnected from '../../../utils/helpers/IsInternetConnected';
import {useDispatch, useSelector} from 'react-redux';
import {
  checkDocumentRequest,
  docCheckRequest,
  logOutFailure,
  logOutRequest,
} from '../../../redux/reducer/AuthReducer';
import Toast from '../../../utils/helpers/Toast';
import Loader from '../../../utils/helpers/Loader';
import Button from '../../../components/Button';
import { SafeAreaView } from 'react-native-safe-area-context';

const Landing = () => {
  const dispatch = useDispatch();
  const {checkDocumentRes, loading} = useSelector(e => e.AuthReducer);

  const List = [
    {
      name: 'Profile Photo',
      nav: 'ProfilePhoto',
      status: checkDocumentRes?.is_picture_uploaded,
    },
    {
      name: 'Driving license',
      nav: 'DrivingLicense',
      status: checkDocumentRes?.is_licence_submitted,
      apvstatus: checkDocumentRes?.is_licence_approved,
      rejstatus: checkDocumentRes?.is_licence_rejected,
    },
    {
      name: 'Aadhar  Card',
      nav: 'AadharCard',
      status: checkDocumentRes?.is_aadhar_submitted,
      apvstatus: checkDocumentRes?.is_aadhar_approved,
      rejstatus: checkDocumentRes?.is_aadhar_rejected,
    },
    {
      name: 'PAN Card',
      nav: 'PanCard',
      status: checkDocumentRes?.is_pan_submitted,
      apvstatus: checkDocumentRes?.is_pan_approved,
      rejstatus: checkDocumentRes?.is_pan_rejected,
    },
    {
      name: 'Registration Certificate(RC)',
      nav: 'RcDoc',
      status: checkDocumentRes?.is_rc_submitted,
      apvstatus: checkDocumentRes?.is_rc_approved,
      rejstatus: checkDocumentRes?.is_rc_rejected,
    },
    {
      name: 'NOC(If Driver not Own the Car)',
      nav: 'Noc',
      status: checkDocumentRes?.is_noc_submitted,
      apvstatus: checkDocumentRes?.is_noc_approved,
      rejstatus: checkDocumentRes?.is_noc_rejected,
    },
    {
      name: 'Add Vehicle',
      nav: 'AddVehicle',
      status: checkDocumentRes?.is_vehicle_submitted,
      // apvstatus: checkDocumentRes?.is_noc_approved,
      // rejstatus: checkDocumentRes?.is_noc_rejected,
    },
  ];

  useFocusEffect(
    useCallback(() => {
      IsInternetConnected()
        .then(() => {
          dispatch(checkDocumentRequest());
        })
        .catch(() => {
          Toast('Network connection problem');
        });
    }, []),
  );

  const onHomePress = () => {
    if (checkDocumentRes?.is_picture_uploaded == false) {
      Toast('Please Upload Profile Photo');
    } else if (checkDocumentRes?.is_licence_submitted == false) {
      Toast('Please Upload Driving License');
    } else if (checkDocumentRes?.is_aadhar_submitted == false) {
      Toast('Please Upload Aadhar Card');
    } else if (checkDocumentRes?.is_pan_submitted == false) {
      Toast('Please Upload Pan Card');
    } else if (checkDocumentRes?.is_rc_submitted == false) {
      Toast('Please Upload Registration Certificate');
    } else if (checkDocumentRes?.is_vehicle_submitted == false) {
      Toast('Please Add Vehicle Details');
    } else {
      dispatch(docCheckRequest(checkDocumentRes?.all_documents_submitted));
    }
  };
  return (
    <SafeAreaView style={styles.mainCon}>
      <Loader visible={loading} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <Image
          source={IMAGES.DocTop}
          style={{height: normalize(150), width: '100%'}}
        />
        <Text numberOfLines={2} style={styles.name}>
          Welcome, {checkDocumentRes?.first_name}
        </Text>
        <Text style={styles.subTxt}>
          Here's what you need to do to set up your account.
        </Text>

        <View>
          {List.map((item, index, arr) => {
            return (
              <TouchableOpacity
                key={index}
                onPress={() => {
                  // navigate(item?.nav);
                  navigate(item?.nav, {
                    apvstatus: item?.apvstatus,
                    status: item?.status,
                    rejstatus: item?.rejstatus,
                  });
                }}
                style={{
                  ...styles.listCon,
                }}>
                <View style={styles.faj}>
                  <Image
                    source={item.status ? ICONS.RightCheck : ICONS.Uncheck}
                    style={styles.check}
                  />
                  <View>
                    <Text style={styles.txtRB12}>{item?.name}</Text>
                    {index !== 0 && index !== 6 && item?.status == true && (
                      <Text style={styles.greentxt}>
                        Submited
                        <Text style={{color: COLORS.black}}>
                          {' '}
                          ||{' '}
                          <Text style={{color: COLORS.orange}}>
                            Waiting for Verification
                          </Text>
                        </Text>
                      </Text>
                    )}
                  </View>
                </View>
                <Image style={styles.arr} source={ICONS.BackIcon} />
              </TouchableOpacity>
            );
          })}
        </View>

        <Button
          onPress={
            () => onHomePress()
            // dispatch(logOutRequest())
          }
          title="Go to Home"
          style1={{
            marginVertical: normalize(20),
            width: '90%',
            alignItems: 'center',
          }}
          style={{
            fontFamily: FONTS.Medium,
            fontSize: normalize(14),
            color: COLORS.white,
          }}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default Landing;

const styles = StyleSheet.create({
  mainCon: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingTop: normalize(30),
  },
  name: {
    fontFamily: FONTS.Bold,
    fontSize: normalize(24),
    color: COLORS.black,
    marginTop: normalize(-25),
    marginLeft: normalize(14),
    textTransform: 'capitalize',
    width: '90%',
    marginBottom: normalize(5),
    lineHeight: normalize(26),
  },
  subTxt: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(12),
    color: COLORS.black,
    marginHorizontal: normalize(14),
    lineHeight: normalize(14),
  },
  greentxt: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(10),
    color: COLORS.yellow,
    lineHeight: normalize(12),
  },
  arr: {
    height: normalize(10),
    width: normalize(6),
    resizeMode: 'contain',
    transform: [{rotate: '180deg'}],
    marginLeft: normalize(8),
    tintColor: COLORS.black,
  },
  txtRB12: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(14),
    color: '#262628',
  },
  listCon: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: normalize(55),
    backgroundColor: COLORS.white,
    marginHorizontal: normalize(14),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginTop: normalize(20),
    borderRadius: normalize(8),
    paddingHorizontal: normalize(12),
  },
  faj: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  check: {
    height: normalize(25),
    width: normalize(25),
    resizeMode: 'contain',
    marginRight: normalize(10),
  },
});
