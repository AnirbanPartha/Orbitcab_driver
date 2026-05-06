import {
  StyleSheet,
  Text,
  View,
  Image,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import Header from '../../components/Header';
import {COLORS, FONTS, ICONS} from '../../themes/Themes';
import normalize from '../../utils/helpers/normalize';
import {useSelector} from 'react-redux';
import Share from 'react-native-share';
import { SafeAreaView } from 'react-native-safe-area-context';

const Refer = () => {
  const {getUserDetailRes} = useSelector(e => e.ProfileReducer);

  const onShare = async () => {
    try {
      Share.open({
        title: 'Orbit Cab',
        message: `Hey there! 🎉 Use my referral code : ${getUserDetailRes?.referral_code} to sign up and earn Joining bonus! \n\n\nDownload the app here: https://play.google.com/store/apps/details?id=com.orbitcabdriver`,
        // url: storeLink,
      })
        .then(res => {
          console.log(res);
        })
        .catch(err => {
          err && console.log(err);
        });
    } catch (error) {
      alert(error.message);
    }
  };
  return (
    <SafeAreaView style={styles.mainCon}>
      <Header title={'Referral Code'} />

      <Image source={ICONS.ReferImg} style={styles.mainImg} />

      <Text style={{...styles.txtR12, textAlign: 'center'}}>
        Share the Referral Code to your {'\n'}friends and eard ₹
        {getUserDetailRes?.referral_price}
      </Text>

      <View style={styles.refCon}>
        <View>
          <Text style={styles.txtR12}>Referral Code</Text>
          <Text style={styles.txtM25}>{getUserDetailRes?.referral_code}</Text>
        </View>
        <TouchableOpacity style={styles.shareCon} onPress={() => onShare()}>
          <Image source={ICONS.SocialShare} style={styles.shareIcon} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Refer;

const styles = StyleSheet.create({
  mainCon: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: normalize(16),
    alignItems: 'center',
  },
  txtR12: {
    fontFamily: FONTS.Regular,
    color: COLORS.black,
    fontSize: normalize(12),
    marginTop: normalize(10),
    lineHeight: normalize(16),
  },
  txtM25: {
    fontFamily: FONTS.Medium,
    color: COLORS.black,
    fontSize: normalize(20),
    letterSpacing: normalize(1.5),
    lineHeight: normalize(30),
  },
  refCon: {
    width: '100%',
    height: normalize(60),
    borderWidth: normalize(1),
    borderColor: COLORS.yellow,
    borderRadius: normalize(12),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: normalize(25),
    paddingLeft: normalize(12),
    backgroundColor: '#2DBB5524',
  },
  shareCon: {
    backgroundColor: COLORS.yellow,
    height: normalize(60),
    width: normalize(60),
    borderRadius: normalize(12),
    justifyContent: 'center',
    alignItems: 'center',
  },
  shareIcon: {
    height: normalize(40),
    width: normalize(30),
    resizeMode: 'contain',
  },
  mainImg: {
    height: Dimensions.get('window').width * 0.9,
    width: Dimensions.get('window').width * 0.9,
    resizeMode: 'contain',
    marginTop: normalize(20),
  },
});
