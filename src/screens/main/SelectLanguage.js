import {
  Dimensions,
  FlatList,
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {COLORS, FONTS, ICONS, IMAGES} from '../../themes/Themes';
import normalize from '../../utils/helpers/normalize';
import {useNavigation} from '@react-navigation/native';
import BackButton from '../../components/BackButton';
import {
  getLanguagesRequest,
  setLanguagesRequest,
} from '../../redux/reducer/ProfileReducer';
import {useDispatch, useSelector} from 'react-redux';
import IsInternetConnected from '../../utils/helpers/IsInternetConnected';
import Toast from '../../utils/helpers/Toast';
import Loader from '../../utils/helpers/Loader';
import { SafeAreaView } from 'react-native-safe-area-context';

const SelectLanguage = () => {
  const dispatch = useDispatch();
  const {getLanguagesRes, isProLoading} = useSelector(e => e.ProfileReducer);
  const {getUserDetailRes} = useSelector(e => e.ProfileReducer);
  const navigation = useNavigation();
  const [select, setSelect] = useState(-1);
  const [selectLang, setSelectLang] = useState('English');
  const Language = ['English', 'Hindi', 'Bengali', 'Kannada'];

  useEffect(() => {
    IsInternetConnected()
      .then(() => {
        dispatch(getLanguagesRequest());
      })
      .catch(() => {
        Toast('Network connection problem');
      });
  }, []);

  const onSelectPress = id => {
    IsInternetConnected()
      .then(() => {
        dispatch(setLanguagesRequest({language_uuid: id}));
      })
      .catch(() => {
        Toast('Network connection problem');
      });
  };

  // console.log('39', getLanguagesRes);
  useEffect(() => {
    setSelectLang(getUserDetailRes?.language?.native_display_name);
  }, [getUserDetailRes]);
  
  return (
    <SafeAreaView style={styles.container}>
      <Loader visible={isProLoading} />
      <BackButton />

      <View style={{alignItems: 'center'}}>
        <Image source={ICONS.Bike} style={styles.icon} />
        <Text style={styles.txtb}>Select Language</Text>
        <FlatList
          data={getLanguagesRes}
          renderItem={({item, index}) => {
            return (
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <TouchableOpacity
                  style={styles.langview}
                  onPress={() => {
                    // setSelect(index),
                    onSelectPress(item?.uuid);
                    // navigation.goBack();
                  }}>
                  {selectLang == item?.native_display_name && (
                    <View style={styles.dot} />
                  )}
                </TouchableOpacity>
                <Text style={styles.txtr15}>{item?.native_display_name}</Text>
              </View>
            );
          }}
        />
      </View>

      <ImageBackground source={IMAGES.SplashBottomImg} style={styles.btmimg}>
        <Text style={styles.txtr}>Terms and Conditions | Privacy Policy</Text>
      </ImageBackground>
    </SafeAreaView>
  );
};

export default SelectLanguage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },

  icon: {
    height: normalize(80),
    width: normalize(80),
    resizeMode: 'contain',
    marginVertical: normalize(5),
  },

  txtb: {
    fontFamily: FONTS.Bold,
    fontSize: normalize(20),
    color: COLORS.black,
  },
  txtr: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(10),
    color: 'rgba(0, 0, 0, 0.5)',
    marginVertical: normalize(5),
    position: 'absolute',
    bottom: normalize(0),
  },
  txtr15: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(14),
    color: COLORS.black,
    marginLeft: normalize(10),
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
  btmimg: {
    position: 'absolute',
    bottom: 0,
    height: Dimensions.get('window').height * 0.32,
    width: '100%',
    resizeMode: 'stretch',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
});
