import {StyleSheet, Text, View, Image} from 'react-native';
import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import normalize from '../utils/helpers/normalize';
import Home from '../screens/main/Home';
import Wallet from '../screens/main/Wallet';
import {COLORS, FONTS, ICONS} from '../themes/Themes';
import Account from '../screens/main/Account';
import Trips from '../screens/main/Trips';
import {useSelector} from 'react-redux';
import Toast from '../utils/helpers/Toast';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Tab = createBottomTabNavigator();

const BottomTab = () => {
  const insets = useSafeAreaInsets();
  const {getUserDetailRes, getCancleReasonRes, isProLoading} = useSelector(
    e => e.ProfileReducer,
  );

  const onTabPress = e => {
    e.preventDefault();
    Toast('Please wait for Document Verification');
  };
  return (
    <Tab.Navigator
      initialRouteName="Home" //"Trips"
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarShowLabel: false,
        tabBarStyle: {
          height: normalize(70),
          borderTopWidth: normalize(1),
          borderTopColor: '#EFEFEF',
          borderTopRightRadius: normalize(8),
          borderTopLeftRadius: normalize(8),
          paddingTop: normalize(15),
          bottom: insets.bottom,
        },
      }}>
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({color, focused}) => (
            <>
              <Image
                source={ICONS.Home}
                style={{
                  height: normalize(22),
                  width: normalize(22),
                  resizeMode: 'contain',
                  tintColor: focused ? COLORS.black : COLORS.inactiveTwo,
                }}
              />
              <Text
                style={{
                  fontSize: normalize(10),
                  fontFamily: FONTS.Regular,
                  color: focused ? COLORS.black : COLORS.inactiveTwo,
                  marginTop: normalize(5),
                  textAlign: 'center',
                  width: '200%',
                }}>
                Home
              </Text>
            </>
          ),
        }}
      />
      <Tab.Screen
        name="Wallet"
        component={Wallet}
        // listeners={{
        //   tabPress: e => {
        //     // Prevent default action
        //     getUserDetailRes?.all_documents_approved == false
        //       ? onTabPress(e)
        //       : null;
        //   },
        // }}
        options={{
          tabBarIcon: ({color, focused}) => (
            <>
              <Image
                source={ICONS.Wallet}
                style={{
                  height: normalize(22),
                  width: normalize(22),
                  resizeMode: 'contain',
                  tintColor: focused ? COLORS.black : COLORS.inactiveTwo,
                }}
              />
              <Text
                style={{
                  fontSize: normalize(10),
                  fontFamily: FONTS.Regular,
                  color: focused ? COLORS.black : COLORS.inactiveTwo,
                  marginTop: normalize(5),
                  textAlign: 'center',
                  width: '200%',
                }}>
                Wallet
              </Text>
            </>
          ),
        }}
      />
      <Tab.Screen
        name="Trips"
        component={Trips}
        listeners={{
          tabPress: e => {
            // Prevent default action
            getUserDetailRes?.all_documents_approved == false
              ? onTabPress(e)
              : null;
          },
        }}
        options={{
          tabBarIcon: ({color, focused}) => (
            <>
              <Image
                source={ICONS.Trips}
                style={{
                  height: normalize(22),
                  width: normalize(22),
                  resizeMode: 'contain',
                  tintColor: focused ? COLORS.black : COLORS.inactiveTwo,
                }}
              />
              <Text
                style={{
                  fontSize: normalize(10),
                  fontFamily: FONTS.Regular,
                  color: focused ? COLORS.black : COLORS.inactiveTwo,
                  marginTop: normalize(5),
                  textAlign: 'center',
                  width: '200%',
                }}>
                Your Trips
              </Text>
            </>
          ),
        }}
      />
      <Tab.Screen
        name="Account"
        component={Account}
        options={{
          tabBarIcon: ({color, focused}) => (
            <>
              <Image
                source={ICONS.Account}
                style={{
                  height: normalize(22),
                  width: normalize(22),
                  resizeMode: 'contain',
                  tintColor: focused ? COLORS.black : COLORS.inactiveTwo,
                }}
              />
              <Text
                style={{
                  fontSize: normalize(10),
                  fontFamily: FONTS.Regular,
                  color: focused ? COLORS.black : COLORS.inactiveTwo,
                  marginTop: normalize(5),
                  textAlign: 'center',
                  width: '200%',
                }}>
                Account
              </Text>
            </>
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomTab;

const styles = StyleSheet.create({});
