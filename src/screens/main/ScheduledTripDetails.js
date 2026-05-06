import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import {COLORS, FONTS, ICONS, IMAGES} from '../../themes/Themes';
import normalize from '../../utils/helpers/normalize';
import Header from '../../components/Header';
import Button from '../../components/Button';
import { SafeAreaView } from 'react-native-safe-area-context';

const ScheduledTripDetails = () => {
  return (
    <SafeAreaView style={styles.main}>
      <Header title={'Scheduled Trip Details'} />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.fj}>
          <View style={styles.Container1}>
            <Image style={styles.profilePic} source={IMAGES.DemoOne} />
            <View style={{width: '70%'}}>
              <Text numberOfLines={1} style={styles.txtMB}>
                Gregory Smith
              </Text>

              <View style={styles.fa}>
                <View
                  style={{
                    alignItems: 'center',
                    marginRight: normalize(4),
                  }}>
                  <Image style={styles.pin} source={ICONS.GreenPin} />
                  <View style={styles.dashLine} />
                  <Image style={styles.pin} source={ICONS.RedPin} />
                </View>

                <View>
                  <Text style={styles.txtRG} numberOfLines={1}>
                    7958 Swift Village
                  </Text>

                  <View style={styles.line} />

                  <Text style={styles.txtRG} numberOfLines={1}>
                    105 William St, Chicago, US
                  </Text>
                </View>
              </View>
            </View>
          </View>

          <View
            style={{
              alignItems: 'flex-end',
              justifyContent: 'space-between',
            }}>
            <View style={{alignItems: 'flex-end'}}>
              <Text
                style={{
                  ...styles.txtRB9,
                  color: '#11893D',
                }}>
                Completed
              </Text>
              <Text style={{...styles.txtRB16}}>₹4000</Text>
              <Text
                style={{
                  ...styles.txtRB9,
                  color: '#11893D',
                }}>
                UPI Payment
              </Text>
            </View>
          </View>
        </View>

        <Image style={styles.map} source={ICONS.DetailMap} />

        <View style={styles.fa}>
          <Image style={styles.icon} source={ICONS.Clock} />
          <Text style={styles.txtRG10}>12.00am- 3.00pm</Text>
          <Image style={styles.icon} source={ICONS.Calendar} />
          <Text style={styles.txtRG10}>28.01.2024</Text>
          <Image style={styles.icon} source={ICONS.Path} />
          <Text style={styles.txtRG10}>4.9km</Text>
        </View>

        <Button
          title={'Start Trip'}
          style={{color: COLORS.white}}
          style1={{marginVertical: 0, marginTop: normalize(100)}}
        />
        <Button
          title={'Cancel Trip'}
          style={{color: COLORS.white}}
          style1={{
            marginVertical: normalize(15),
            backgroundColor: COLORS.black,
          }}
        />
      </ScrollView>
      
    </SafeAreaView>
  );
};

export default ScheduledTripDetails;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: normalize(16),
  },
  fj: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: normalize(20),
  },
  Container1: {flexDirection: 'row', width: '70%'},
  profilePic: {
    height: normalize(42),
    width: normalize(42),
    resizeMode: 'contain',
    marginRight: normalize(10),
  },
  txtMB: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(14),
    color: COLORS.black,
  },
  fa: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pin: {
    height: normalize(20),
    width: normalize(20),
    resizeMode: 'contain',
  },
  dashLine: {
    height: normalize(12),
    borderWidth: normalize(1),
    borderColor: COLORS.inactiveTab,
    borderStyle: 'dashed',
    width: 0,
  },
  txtRG: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(9),
    color: COLORS.black,
  },
  txtRG10: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(10),
    color: COLORS.black,
    marginRight: normalize(16),
  },
  line: {
    width: '100%',
    height: 1,
    backgroundColor: COLORS.inactive,
    marginVertical: normalize(5),
  },
  txtRB9: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(10),
    color: '#242E42',
  },
  txtRB16: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(16),
    color: COLORS.black,
  },
  txtRB14: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(14),
    color: COLORS.red,
    marginTop: normalize(10),
    marginLeft: normalize(10),
  },
  map: {
    height: normalize(155),
    width: '100%',
    resizeMode: 'contain',
  },
  icon: {
    height: normalize(15),
    width: normalize(15),
    resizeMode: 'contain',
    marginRight: normalize(8),
  },
  star: {
    height: normalize(25),
    width: normalize(25),
    resizeMode: 'contain',
    marginRight: normalize(10),
  },
});
