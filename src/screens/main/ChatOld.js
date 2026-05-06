import {
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import {COLORS, FONTS, ICONS, IMAGES} from '../../themes/Themes';
import BackButton from '../../components/BackButton';
import normalize from '../../utils/helpers/normalize';
import { SafeAreaView } from 'react-native-safe-area-context';

const ChatOld = () => {
  const msgArr = [
    {
      type: '1',
      msg: 'Hello, are you nearby?',
    },
    {
      type: '2',
      msg: 'I will be there in a few mins',
    },
    {
      type: '1',
      msg: 'OK, I am waiting at Vinmark Store',
    },
    {
      type: '2',
      msg: 'Sorry , I am stuck in traffic. Please give me a moment.',
    },
    {
      type: '1',
      msg: 'OK, I am waiting at Vinmark Store',
    },
    {
      type: '2',
      msg: 'Sorry , I am stuck in traffic. Please give me a moment.',
    },
    {
      type: '1',
      msg: 'OK, I am waiting at Vinmark Store',
    },
    {
      type: '2',
      msg: 'Sorry , I am stuck in traffic. Please give me a moment.',
    },
  ];

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.white}}>
      <BackButton />

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginHorizontal: normalize(14),
        }}>
        <Text style={styles.txtM}>Gregory Smith</Text>
        <Image style={styles.profilePic} source={IMAGES.DemoOne} />
      </View>

      <View style={styles.line} />

      <FlatList
        data={msgArr}
        style={{marginHorizontal: normalize(18)}}
        showsVerticalScrollIndicator={false}
        bounces={false}
        renderItem={({item, index}) => {
          return (
            <View style={{marginBottom: normalize(5)}}>
              <View
                style={{
                  ...styles.msgCon,
                  backgroundColor:
                    item?.type == 1 ? COLORS.yellow : COLORS.inactive,
                  borderBottomRightRadius: item?.type == 1 ? 0 : normalize(10),
                  borderBottomLeftRadius: item?.type == 1 ? normalize(10) : 0,
                  alignSelf: item?.type == 1 ? 'flex-end' : 'flex-start',
                }}>
                <Text style={styles.txtR}>{item?.msg}</Text>
              </View>
              <View
                style={{
                  ...styles.triangleCorner,
                  borderTopColor:
                    item?.type == 1 ? COLORS.yellow : COLORS.inactive,
                  transform: [{rotate: item?.type == 1 ? '90deg' : '0deg'}],
                  alignSelf: item?.type == 1 ? 'flex-end' : 'flex-start',
                }}
              />
            </View>
          );
        }}
        ListFooterComponent={<View style={{height: normalize(90)}} />}
      />

      <View
        style={{
          position: 'absolute',
          bottom: 0,
          height: normalize(80),
          width: '100%',
          backgroundColor: COLORS.inactive,
        }}>
        <View
          style={{
            ...styles.faj,
            paddingHorizontal: normalize(14),
            marginTop: normalize(10),
          }}>
          <TextInput
            placeholder="Type a message..."
            cursorColor={'#42f5ad'}
            placeholderTextColor={COLORS.inactiveTab}
            style={styles.msgInput}
          />
          <TouchableOpacity>
            <Image style={styles.sendIcon} source={ICONS.Send} />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default ChatOld;

const styles = StyleSheet.create({
  triangleCorner: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderRightWidth: normalize(12),
    borderTopWidth: normalize(12),
    borderRightColor: 'transparent',
  },
  txtM: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(24),
    color: COLORS.black,
  },
  txtR: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.black,
  },
  profilePic: {
    height: normalize(42),
    width: normalize(42),
    borderRadius: normalize(100),
    alignSelf: 'center',
  },
  sendIcon: {
    height: normalize(24),
    width: normalize(20),
    resizeMode: 'contain',
  },
  msgCon: {
    width: Dimensions.get('window').width * 0.45,
    paddingHorizontal: normalize(13),
    paddingVertical: normalize(9),
    borderTopRightRadius: normalize(10),
    borderTopLeftRadius: normalize(10),
  },
  line: {
    width: '90%',
    height: 1,
    backgroundColor: COLORS.inactive,
    marginTop: normalize(18),
    alignSelf: 'center',
    marginBottom: normalize(4),
  },
  faj: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  msgInput: {
    height: normalize(38),
    borderWidth: normalize(1),
    borderRadius: normalize(6),
    width: '85%',
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: COLORS.black,
    paddingHorizontal: normalize(10),
    borderColor: COLORS.inactiveTab,
    backgroundColor: COLORS.white,
  },
});
