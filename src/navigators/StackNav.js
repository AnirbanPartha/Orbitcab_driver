import React from 'react';
import {DarkTheme, NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {navigationRef} from '../utils/helpers/RootNaivgation';
import {COLORS} from '../themes/Themes';
import SplashScreen from '../screens/auth/SplashScreen';
import {useDispatch, useSelector} from 'react-redux';
import SelectLanguage from '../screens/main/SelectLanguage';
import SignIn from '../screens/auth/SignIn';
import BottomTab from './BottomTab';
import Notification from '../screens/main/Notification';
import EditAccount from '../screens/main/EditAccount';
import ContactInvite from '../screens/main/ContactInvite';
import InviteScreen from '../screens/main/InviteScreen';
import ReserveTrip from '../screens/main/ReserveTrip';
import Booking from '../screens/main/Booking';
import Payment from '../screens/main/Payment';
import Rating from '../screens/main/Rating';
import Tip from '../screens/main/Tip';
import Booking1 from '../screens/main/Booking1';
import Booking2 from '../screens/main/Booking2';
import Chat from '../screens/main/Chat';
import ForgotPassword from '../screens/auth/ForgotPassword';
import ResetPassword from '../screens/auth/ResetPassword';
import UploadDocument from '../screens/main/UploadDocument';
import BankDetails from '../screens/main/BankDetails';
import ManageVehicles from '../screens/main/ManageVehicles';
import ScheduledTripDetails from '../screens/main/ScheduledTripDetails';
import TripDetails from '../screens/main/TripDetails';
import OtpVerification from '../screens/auth/OtpVerification';
import Landing from '../screens/main/ProfileComplete/Landing';
import ProfilePhoto from '../screens/main/ProfileComplete/ProfilePhoto';
import DrivingLicense from '../screens/main/ProfileComplete/DrivingLicense';
import AadharCard from '../screens/main/ProfileComplete/AadharCard';
import PanCard from '../screens/main/ProfileComplete/PanCard';
import RcDoc from '../screens/main/ProfileComplete/RcDoc';
import Refer from '../screens/main/Refer';
import Noc from '../screens/main/ProfileComplete/Noc';
import ContactUs from '../screens/main/ContactUs';
import Terms from '../screens/main/Terms';
import AddVehicle from '../screens/main/AddVehicle';
import AdminChat from '../screens/main/AdminChat';
const Stack = createStackNavigator();

export default function StackNav() {
  const {token, isLoading, docCheckRes} = useSelector(
    state => state.AuthReducer,
  );

  // const horizontalAnimation = {
  //   gestureDirection: 'horizontal',
  //   detachPreviousScreen: false,
  //   cardStyleInterpolator: ({current, layouts}) => {
  //     return {
  //       cardStyle: {
  //         backgroundColor: 'transparent',
  //         transform: [
  //           {
  //             translateX: current.progress.interpolate({
  //               inputRange: [0, 1],
  //               outputRange: [layouts.screen.width, 0],
  //             }),
  //           },
  //         ],
  //       },
  //     };
  //   },
  // };
  const Screens =
    token == null
      ? {
          SignIn: SignIn,
          ForgotPassword: ForgotPassword,
          ResetPassword: ResetPassword,
          OtpVerification: OtpVerification,
          Terms,
        }
      : docCheckRes == false
      ? {
          Landing,
          ProfilePhoto,
          DrivingLicense,
          AadharCard,
          PanCard,
          RcDoc,
          Noc,
          ManageVehicles,
          AddVehicle,
        }
      : {
          BottomTab: BottomTab,
          SelectLanguage: SelectLanguage,
          Notification: Notification,
          EditAccount: EditAccount,
          ContactInvite: ContactInvite,
          InviteScreen: InviteScreen,
          ReserveTrip: ReserveTrip,
          Booking: Booking,
          Booking1: Booking1,
          Booking2: Booking2,
          Payment: Payment,
          Rating: Rating,
          Tip: Tip,
          Chat: Chat,
          UploadDocument: UploadDocument,
          BankDetails: BankDetails,
          ManageVehicles: ManageVehicles,
          ScheduledTripDetails: ScheduledTripDetails,
          TripDetails: TripDetails,
          Refer,
          DrivingLicense,
          AadharCard,
          PanCard,
          RcDoc,
          Noc,
          Terms,
          ContactUs,
          AddVehicle,
          AdminChat,
        };

  if (isLoading) {
    return (
      <NavigationContainer>
        <SplashScreen />
      </NavigationContainer>
    );
  } else {
    return (
      <NavigationContainer ref={navigationRef}>
        <Stack.Navigator
        // screenOptions={horizontalAnimation}
        >
          {Object.entries({
            ...Screens,
          }).map(([name, component], index) => {
            return (
              <Stack.Screen
                key={index}
                options={{headerShown: false, gestureEnabled: false}}
                name={name}
                component={component}
              />
            );
          })}
        </Stack.Navigator>
      </NavigationContainer>
    );
  }
}
