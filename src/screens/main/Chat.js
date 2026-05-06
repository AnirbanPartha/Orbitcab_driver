import {
  Dimensions,
  FlatList,
  Image,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import {COLORS, FONTS, ICONS, IMAGES} from '../../themes/Themes';
import BackButton from '../../components/BackButton';
import normalize from '../../utils/helpers/normalize';
// import {Bubble, GiftedChat, Send} from 'react-native-gifted-chat';
import {useDispatch, useSelector} from 'react-redux';
import firestore from '@react-native-firebase/firestore';
import {sendNotificationRequest} from '../../redux/reducer/BookingReducer';
import { SafeAreaView } from 'react-native-safe-area-context';
const HEIGHT = Dimensions.get('screen').height;
const WIDTH = Dimensions.get('screen').width;
const Chat = () => {
  const dispatch = useDispatch();
  const scrollViewRef = useRef();
  const {getUserDetailRes} = useSelector(e => e.ProfileReducer);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const [keyboardHeight, setKeyboardHeight] = useState(0);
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
  // const postReducer = useSelector(state => state.ProfileReducer);

  const {AcceptBookingRes} = useSelector(e => e.BookingReducer);

  const renderBubble = props => {
    return (
      // <Bubble
      //   {...props}
      //   wrapperStyle={{
      //     right: {
      //       backgroundColor: COLORS?.light_green,
      //       marginTop: 10,
      //       borderRadius: 5,
      //     },
      //     left: {
      //       // borderWidth: 1,
      //       marginTop: 10,
      //       // width: WIDTH,
      //       marginLeft: -25,
      //       // borderRadius: 5,
      //     },
      //   }}
      // />
      <></>
    );
  };

  const renderSend = props => {
    return (
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
        }}>
        {/* <Send {...props}> */}
        <View
          style={{
            marginRight: normalize(10),
            marginBottom: normalize(10),
            alignSelf: 'flex-end',
          }}>
          <Image
            source={ICONS?.Send}
            resizeMode={'contain'}
            style={[styles.sendIcon]}
          />
        </View>
        {/* </Send> */}
      </View>
    );
  };

  const scrollToBottomComponent = () => {
    return (
      <Image
        source={ICONS?.DropDown}
        resizeMode={'contain'}
        style={{
          height: normalize(20),
          width: normalize(20),
          resizeMode: 'contain',
          tintColor: COLORS.black,
        }}
      />
    );
  };

  // const onSend = React.useCallback(async (message = []) => {
  //   let msg = message[0];

  //   console.log('Message:127 ', msg, message);
  //   // console.log('Messages: ', messages);
  //   // console.log(PostReducer);
  //   let myMsg = {
  //     ...msg,
  //     sendBy: AcceptBookingRes?.bookings?.user_id,
  //     sendTo: AcceptBookingRes?.user_id,
  //     createdAt: msg ? Date.parse(msg.createdAt) : Date.now(),
  //   };

  //   setMessages(previousMessages => GiftedChat.append(previousMessages, myMsg));
  //   firestore()
  //     .collection('chats')
  //     .doc(String(AcceptBookingRes?.booking_id))
  //     .collection('message')
  //     .add(myMsg);

  //   dispatch(
  //     sendNotificationRequest({
  //       room_id: String(AcceptBookingRes?.booking_id),
  //       user_id: String(AcceptBookingRes?.user_id),
  //       driver_id: String(AcceptBookingRes?.bookings?.user_id),
  //       booking_id: String(AcceptBookingRes?.bookings?.booking_id),
  //       message: message[0]?.text,
  //     }),
  //   );
  //   console.log('153', myMsg);
  // }, []);

  const onSend = () => {
    let msg = newMessage;
    let myMsg = {
      text: msg,
      sendBy: AcceptBookingRes?.bookings?.user_id,
      sendTo: AcceptBookingRes?.user_id,
      createdAt: Date.now(),
    };
    // msg ? Date.parse(msg.createdAt) :
    setMessages(prevMessages => [...prevMessages, myMsg]);

    firestore()
      .collection('chats')
      .doc(String(AcceptBookingRes?.booking_id))
      .collection('message')
      .add(myMsg);

    dispatch(
      sendNotificationRequest({
        room_id: String(AcceptBookingRes?.booking_id),
        user_id: String(AcceptBookingRes?.user_id),
        driver_id: String(AcceptBookingRes?.bookings?.user_id),
        booking_id: String(AcceptBookingRes?.bookings?.booking_id),
        message: msg,
      }),
    );

    setNewMessage('');

    console.log('153', myMsg);
  };

  useEffect(() => {
    // console.log(moment().format('x'));

    // const subscribe = firestore()
    //   .collection('chats')
    //   .doc(String(AcceptBookingRes?.booking_id))
    //   .collection('message')
    //   .orderBy('createdAt', 'desc');
    // subscribe.onSnapshot(querySnapshot => {
    //   // console.log('Previous data: ', querySnapshot);
    //   if (querySnapshot != null) {
    //     let allmessage = querySnapshot.docs.map(item => {
    //       console.log('Previous data 1111111', item);
    //       return {...item?._data, createdAt: item?._data?.createdAt};
    //     });
    //     setMessages(allmessage);
    //   }
    // });
    // return () => subscribe;

    const subscribe = firestore()
      .collection('chats')
      .doc(String(AcceptBookingRes?.booking_id))
      .collection('message')
      .orderBy('createdAt', 'asc');
    subscribe.onSnapshot(querySnapshot => {
      // console.log('Previous data: ', querySnapshot);
      if (querySnapshot != null) {
        let allmessage = querySnapshot.docs.map(item => {
          console.log('Previous data 1111111', item);
          return {...item?._data, createdAt: item?._data?.createdAt};
        });
        setMessages(allmessage);
      }
    });
    return () => subscribe;
  }, []);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      event => {
        setKeyboardVisible(true);
        setKeyboardHeight(event.endCoordinates.height);
      },
    );

    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardVisible(false);
        setKeyboardHeight(0);
      },
    );

    // Clean up the listeners on component unmount
    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  useEffect(() => {
    // Scroll to the end of the FlatList when messages change
    if (scrollViewRef.current && messages.length > 0) {
      // Use setTimeout to ensure the FlatList has rendered the messages
      const timeoutId = setTimeout(() => {
        if (scrollViewRef.current) {
          // Check if ref is still valid
          scrollViewRef.current.scrollToEnd({animated: true});
        }
      }, 100); // Adjust the timeout duration if necessary

      // Cleanup timeout on unmount or when messages change
      return () => clearTimeout(timeoutId);
    }
  }, [messages, isKeyboardVisible]);

  console.log('222', messages);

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
        <Text style={styles.txtM}>{AcceptBookingRes?.user}</Text>
        <Image
          style={styles.profilePic}
          source={
            AcceptBookingRes?.profile_picture !== ''
              ? {uri: AcceptBookingRes?.profile_picture}
              : IMAGES.DemoOne
          }
        />
      </View>

      <View style={styles.line} />

      <View
        style={{
          flex: 1,
        }}>
        <FlatList
          ref={scrollViewRef}
          data={messages}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item, index) => `${index}`}
          renderItem={({item, index}) => {
            return (
              <View
                style={{
                  alignItems:
                    item?.sendBy == getUserDetailRes?.id
                      ? 'flex-end'
                      : 'flex-start',
                  width: '100%',
                  paddingHorizontal: normalize(5),
                }}>
                <View
                  style={{
                    maxWidth: '60%',
                    margin: normalize(10),
                    padding: normalize(10),
                    borderRadius: normalize(10),
                    backgroundColor: COLORS?.light_green,
                    // marginTop: 10,
                    // borderRadius: 5,
                  }}>
                  <Text
                    style={{
                      textAlign:
                        item?.sendBy == getUserDetailRes?.id ? 'right' : 'left',
                      fontSize: normalize(12),
                      fontFamily: FONTS.Medium,
                      color: COLORS.white,
                    }}>
                    {item?.text}
                  </Text>
                  <Text
                    style={{
                      textAlign:
                        item?.sendBy == getUserDetailRes?.id ? 'right' : 'left',
                      fontSize: normalize(9),
                      fontFamily: FONTS.OpenSans_Regular,
                      color: COLORS.white,
                    }}>
                    {new Date(item?.createdAt).toLocaleString('en-US', {
                      hour: 'numeric',
                      minute: '2-digit',
                      hour12: true,
                    })}
                  </Text>
                </View>
              </View>
            );
          }}
          ListFooterComponent={<View style={{height: normalize(20)}} />}
        />
      </View>

      <View
        style={{
          ...styles.msgCon,
          // marginBottom: isKeyboardVisible ? keyboardHeight : 0,
        }}>
        <TextInput
          style={styles.txtInput}
          value={newMessage}
          onChangeText={e => setNewMessage(e)}
          placeholder="Message"
          placeholderTextColor={COLORS.placeholderColor}
        />
        <TouchableOpacity
          style={styles.btnCon}
          onPress={() => {
            if (newMessage == '') {
              Toast('Please Enter Your Message');
            } else {
              onSend();
            }
          }}>
          <Image source={ICONS.Send} style={styles.icon} />
        </TouchableOpacity>
      </View>
      {/*   <GiftedChat
        messages={messages}
        onSend={messages => {
          console.log('Control Coming');
          onSend(messages);
        }}
        textInputStyle={{
          backgroundColor: COLORS.white,
        }}
        renderBubble={renderBubble}
        alwaysShowSend
        renderSend={renderSend}
        scrollToBottom
        scrollToBottomComponent={scrollToBottomComponent}
        textInputProps={{
          style: {
            color: '#000', // Change the text color to black
            width: '85%',
            paddingLeft: normalize(14),
            paddingVertical: normalize(14),
          },
          placeholderTextColor: '#ccc', // Change the placeholder text color to gray
        }}
        // renderChatFooter={renderChatFooter}
        user={{
          _id: AcceptBookingRes?.bookings?.user_id,
        }}
      />
      {/* <FlatList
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
      /> */}

      {/* <View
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
      </View> */}
    </SafeAreaView>
  );
};

export default Chat;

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
    fontSize: normalize(18),
    color: COLORS.black,
    width: '75%',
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

  msgCon: {
    height: normalize(70),
    justifyContent: 'center',
    backgroundColor: '#EBEBEB',
    paddingVertical: normalize(5),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: normalize(12),
  },
  txtInput: {
    height: '75%',
    paddingHorizontal: normalize(12),
    fontSize: normalize(12),
    fontFamily: FONTS.OpenSans_Medium,
    backgroundColor: COLORS.white,
    width: '80%',
    borderRadius: normalize(10),
    color: COLORS.black,
  },
  btnCon: {
    height: normalize(40),
    width: normalize(40),
    backgroundColor: COLORS.white,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    height: normalize(20),
    width: normalize(20),
    resizeMode: 'contain',
    tintColor: COLORS.skyBlue,
    // transform: [{rotate: '-30 deg'}],
  },
});
