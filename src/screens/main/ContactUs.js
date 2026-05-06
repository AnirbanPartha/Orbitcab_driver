import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect} from 'react';
import {getPagesRequest} from '../../redux/reducer/ProfileReducer';
import IsInternetConnected from '../../utils/helpers/IsInternetConnected';
import {useDispatch, useSelector} from 'react-redux';
import Toast from '../../utils/helpers/Toast';
import normalize from '../../utils/helpers/normalize';
import Header from '../../components/Header';
import {COLORS, FONTS, ICONS} from '../../themes/Themes';
import Loader from '../../utils/helpers/Loader';
import { SafeAreaView } from 'react-native-safe-area-context';

const ContactUs = () => {
  const dispatch = useDispatch();
  const {getPagesRes, isProLoading} = useSelector(e => e.ProfileReducer);

  useEffect(() => {
    IsInternetConnected()
      .then(() => {
        dispatch(
          getPagesRequest({
            slug: 'contact-us',
          }),
        );
      })
      .catch(() => {
        Toast('Network connection problem');
      });
  }, []);

  return (
    <SafeAreaView style={styles.main}>
      <Loader visible={isProLoading} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <Header title={'Contact Us'} />

        {/* <Text style={styles.txt}>{getPagesRes?.content}</Text> */}
        <Text style={styles.txtM}>To get more info contact with us</Text>

        <TouchableOpacity style={styles.touchCon}>
          <Image style={styles.icon} source={ICONS.phone} />
          <Text style={styles.txtM14}>9808248823</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.touchCon}>
          <Image style={styles.icon} source={ICONS.email} />
          <Text style={styles.txtM14}> caborbit@gmail.com</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.touchCon} disabled={true}>
          <Image style={styles.icon} source={ICONS.loc} />
          <Text style={styles.txtM14}>9 Old Survey Road, Dehradun , Uttrakhand Pincode:- 248001</Text>
        </TouchableOpacity>

        <View
          style={{
            backgroundColor: '#2DBB5520',
            borderRadius: normalize(20),
            paddingVertical: normalize(20),
            alignItems: 'center',
            width: '90%',
            alignSelf: 'center',
            marginTop:normalize(35),
            flexDirection:'row',
            paddingHorizontal:normalize(20)
          }}>
          <Text style={styles.txt}>Follow Us On</Text>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            {/* <TouchableOpacity>
              <Image style={styles.iconTwo} source={ICONS.twitter} />
            </TouchableOpacity>
            <TouchableOpacity>
              <Image style={styles.iconTwo} source={ICONS.facebook} />
            </TouchableOpacity> */}
            <TouchableOpacity>
              <Image style={styles.iconTwo} source={ICONS.instagram} />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ContactUs;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: normalize(14),
  },
  txt: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(16),
    color: COLORS.black,
  },
  txtM: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(16),
    color: COLORS.black,
    marginTop: normalize(25),
    textAlign: 'center',
    marginBottom: normalize(10),
  },
  txtM14: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(14),
    color: COLORS.black,
  },
  icon: {
    height: normalize(18),
    width: normalize(18),
    resizeMode: 'contain',
    tintColor:'#2DBB55',
    marginRight: normalize(10),
  },
  iconTwo: {
    height: normalize(35),
    width: normalize(35),
    resizeMode: 'contain',
    marginHorizontal: normalize(10),
  },
  touchCon: {
    width: '90%',
    backgroundColor: COLORS.white,
    borderRadius: normalize(10),
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: 'rgba(0,0,0,0.4)',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 5,
    marginVertical: normalize(10),
    paddingHorizontal: normalize(16),
    paddingVertical: normalize(12),
  },
});
