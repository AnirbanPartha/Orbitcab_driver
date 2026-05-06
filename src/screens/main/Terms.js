import { ScrollView, StyleSheet, Text, View} from 'react-native';
import React, {useEffect} from 'react';
import {getPagesRequest} from '../../redux/reducer/ProfileReducer';
import IsInternetConnected from '../../utils/helpers/IsInternetConnected';
import {useDispatch, useSelector} from 'react-redux';
import Toast from '../../utils/helpers/Toast';
import normalize from '../../utils/helpers/normalize';
import Header from '../../components/Header';
import {COLORS, FONTS} from '../../themes/Themes';
import Loader from '../../utils/helpers/Loader';
import HTMLView from 'react-native-htmlview';
import { SafeAreaView } from 'react-native-safe-area-context';

const Terms = () => {
  const dispatch = useDispatch();
  const {getPagesRes, isProLoading} = useSelector(e => e.ProfileReducer);

  useEffect(() => {
    IsInternetConnected()
      .then(() => {
        dispatch(
          getPagesRequest({
            slug: 'terms-condition',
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
      <Header title={'Terms & Privacy Policy'} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{marginTop: normalize(5)}}>
        {/* <Text style={styles.txt}>{getPagesRes?.content}</Text> */}
        <HTMLView
          value={getPagesRes?.content}
          stylesheet={{color: COLORS.black}}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default Terms;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: normalize(14),
  },
  txt: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.black,
    marginVertical: normalize(10),
  },
});
