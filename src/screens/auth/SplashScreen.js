import {
  Dimensions,
  Image,
  ImageBackground,
  PermissionsAndroid,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useEffect} from 'react';
import {COLORS, FONTS, ICONS, IMAGES} from '../../themes/Themes';
import normalize from '../../utils/helpers/normalize';
import {useNavigation} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import {tokenRequest} from '../../redux/reducer/AuthReducer';
import { SafeAreaView } from 'react-native-safe-area-context';

const SplashScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  useEffect(() => {
    setTimeout(() => {
      dispatch(tokenRequest());
    }, 3000);
  }, []);


 
  // React.useEffect(() => {
  //   GetCurrentLocation();
  // }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Image source={IMAGES.SplashTopImg} style={styles.topimg} />
      <View style={styles.main}>
        <Image source={ICONS.Logo} style={styles.icon} />
        <Text style={styles.txtrb}>Captain App</Text>
      </View>
      <ImageBackground source={IMAGES.SplashBottomImg} style={styles.btmimg}>
        <Text style={styles.txtr}>Terms and Conditions | Privacy Policy</Text>
      </ImageBackground>
    </SafeAreaView>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  main: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {height: normalize(120), width: normalize(100), resizeMode: 'contain'},
  btmimg: {
    position: 'absolute',
    bottom: 0,
    height: Dimensions.get('window').height * 0.32,
    width: '100%',
    resizeMode: 'stretch',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  topimg: {
    position: 'absolute',
    top: 0,
    height: Dimensions.get('window').height * 0.32,
    width: '100%',
    resizeMode: 'stretch',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  txtr: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(10),
    color: 'rgba(0, 0, 0, 0.5)',
    marginVertical: normalize(5),
  },
  txtrb: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(14),
    color: COLORS.black,
    textAlign: 'center',
    marginTop: normalize(1),
  },
});
