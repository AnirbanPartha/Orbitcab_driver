import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
// import io from 'socket.io-client';
import socket from '../../../socket';
import constants from '../../utils/helpers/constants';
import {useDispatch, useSelector} from 'react-redux';
import {io} from 'socket.io-client';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {FONTS} from '../../themes/Themes';
import normalize from '../../utils/helpers/normalize';
import BackButton from '../../components/BackButton';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AdminChat() {
  const {getUserDetailRes, isProLoading} = useSelector(e => e.ProfileReducer);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [room, setRoom] = useState('');
  const dispatch = useDispatch();

  console.log('29',constants?.userId);
  // const [socket, setSocket] = useState(null);

  // const socketIo = io(constants.SOCKET_URL);

  function isEmpty(item) {
    if (item == '' || item == null || item == undefined) return true;
    return false;
  }
  useEffect(async () => {
    console.log('ROOM NAME PRESENT: ', isEmpty(await AsyncStorage?.getItem('ROOMNAME')));
    if (isEmpty(await AsyncStorage?.getItem('ROOMNAME'))) {
      console.log('ROOM NAME ID: ', getUserDetailRes?.id);
      socket.emit('create room', getUserDetailRes?.id);
      console.log('ROOM NAME ID 2: ', socket);
      socket.on('room created', async roomN => {
        console.log('roomNroomNAME:  ', roomN);
        setRoom(roomN);
 
        await AsyncStorage.setItem(
          'ROOMNAME',
          'Room-1-' + getUserDetailRes?.id,
        );
      });
      socket.on('chat message', msg => {
        console.log('6161616161---------------->', msg);
        setMessages(prevMessages => [...prevMessages, msg]);
      });
    } else {
      // console.log('ROOM NAME: ', await AsyncStorage?.getItem('ROOMNAME'));
      // console.log('SOCKET DATA DISPLAY: ', socket);
      socket.emit('join room', 'Room-1-' + getUserDetailRes?.id);
 
      socket.on('previous messages', messages => {
        console.log('555555----------->', messages);
        // Display previous messages in the chat interface
        setMessages(messages);
      });
      socket.on('chat message', msg => {
        console.log('6262626262---------------->', msg);
        setMessages(prevMessages => [...prevMessages, msg]);
      });
    }
  }, []);
  socket.on('previous messages', messages => {
    console.log('555555----------->', messages);
    // Display previous messages in the chat interface
    setMessages(messages);
  });

  const sendMessage = () => {
    if (message.trim()) {
      console.log(message, room);
      socket.emit('chat message', {
        roomName: 'Room-1-' + getUserDetailRes?.id,
        message: message,
      });

      // setMessages(prevMessages => [
      //   ...prevMessages,
      //   {
      //     message: message,
      //     roomId: room,
      //     time: '10 AM',
      //     user: 'rider',
      //   },
      // ]);
      setMessage('');
    }
  };

  console.log('100',messages);
  return (
    <SafeAreaView style={styles.containerm}>
      <BackButton />
      <View style={styles.container}>
        <FlatList
          data={messages}
          renderItem={({item}) => (
            <View style={styles.message}>
              <Text
                style={{textAlign: item?.user == 'Admin' ? 'left' : 'right',
                  color: 'black',
                  fontFamily: FONTS.Regular,
                  fontSize: normalize(10),
                }}>
                {item?.message}
              </Text>
            </View>
          )}
          keyExtractor={(item, index) => index.toString()}
        />
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={message}
            onChangeText={item => {
              setMessage(item);
            }}
            placeholder="Type a message"
          />
          <Button title="Send" onPress={sendMessage} />
        </View>
      </View>
    </SafeAreaView>
  );
}
 
const styles = StyleSheet.create({
  containerm: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 10,
    justifyContent: 'space-between',
    // backgroundColor:'red'
  },
  message: {
    padding: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 5,
    marginBottom: 5,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    marginRight: 10,
  },
});
 
