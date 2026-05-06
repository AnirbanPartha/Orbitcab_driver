import {
  Dimensions,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {COLORS, FONTS, ICONS, IMAGES} from '../../themes/Themes';
import Header from '../../components/Header';
import TextInputItem from '../../components/TextInputItem';
import normalize from '../../utils/helpers/normalize';
import Button from '../../components/Button';
import {useDispatch, useSelector} from 'react-redux';
import {
  cityListRequest,
  deleteVehiclesRequest,
  getVDetailsRequest,
  getVehicleTypeRequest,
  getVehiclesRequest,
  myVehicleListRequest,
  setAsPrimaryRequest,
  updateLicenceCityRequest,
  updateVehiclesRequest,
} from '../../redux/reducer/ProfileReducer';
import Modal from 'react-native-modal';
import Toast from '../../utils/helpers/Toast';
import IsInternetConnected from '../../utils/helpers/IsInternetConnected';
import Loader from '../../utils/helpers/Loader';
import {navigate} from '../../utils/helpers/RootNaivgation';
import {useFocusEffect} from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

const ManageVehicles = () => {
  const dispatch = useDispatch();
  const {
    isProLoading,
    getUserDetailRes,
    cityListRes,
    getVehiclesRes,
    getVehicleTypeRes,
    myVehicleListRes,
  } = useSelector(e => e.ProfileReducer);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisible1, setModalVisible1] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [license, setLicense] = useState('');
  const [city, setCity] = useState({});
  const [search, setSearch] = useState('');
  const [vehicles, setVehicale] = useState([]);
  const [vtype, setVType] = useState('');

  const handle_setValue = (flied, index, value) => {
    let array = [...vehicles];
    array[index] = {...array[index], [flied]: value};
    setVehicale(array);
  };

  const numberArr = [
    '1',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '8',
    '9',
    '10',
    '11',
    '12',
  ];

  const VehicaleType = ['Bike', 'Suv', 'Taxi'];

  useEffect(() => {
    dispatch(
      cityListRequest({
        country_id: 101,
        // city: '',
      }),
    );
  }, []);

  useFocusEffect(
    useCallback(() => {
      IsInternetConnected()
        .then(() => {
          // dispatch(getVehiclesRequest());
          // dispatch(getVehicleTypeRequest());
          dispatch(myVehicleListRequest());
        })
        .catch(() => {
          Toast('Network connection problem');
        });
    }, []),
  );

  useMemo(() => {
    setLicense(getUserDetailRes?.license_no);
    setCity(getUserDetailRes?.city);

    // if (getVehiclesRes?.vehicles?.length < 1) {
    //   setVehicale([
    //     {plate_no: '', name: '', seating_capacity: '', color: '', milage: ''},
    //   ]);
    // } else {
    //   setVehicale(getVehiclesRes?.vehicles);
    // }
  }, [getUserDetailRes]);

  const onUpdatePress = () => {
    if (!city?.name) {
      Toast('Please Select Your City');
    } else if (!license) {
      Toast('Please Enter Your License No');
    }
    //  else if (vehicles?.length < 1) {
    //   Toast('Please Enter Vehicle Details');
    // }
    // else if (
    //   vehicles[0]?.plate_no == '' ||
    //   vehicles[0]?.name == '' ||
    //   vehicles[0]?.seating_capacity == '' ||
    //   vehicles[0]?.color == '' ||
    //   vehicles[0]?.milage == ''
    // ) {
    //   Toast('Please Enter Vehicle Details');
    // }
    else {
      console.log('vehicles', vehicles);
      IsInternetConnected()
        .then(() => {
          dispatch(
            updateLicenceCityRequest({
              license_no: license,
              city: city?.id,
              // vehicles: vehicles,
            }),
          );
        })
        .catch(() => {
          Toast('Network connection problem');
        });
    }
  };

  const onDeletePress = (id, index) => {
    IsInternetConnected()
      .then(() => {
        dispatch(
          deleteVehiclesRequest({
            uuid: id,
          }),
        );
      })
      .catch(() => {
        Toast('Network connection problem');
      });
  };

  const onEditPress = id => {
    IsInternetConnected()
      .then(() => {
        dispatch(
          getVDetailsRequest({
            vehicle_id: id,
          }),
        );
      })
      .catch(() => {
        Toast('Network connection problem');
      });
  };

  const onPrimaryPress = id => {
    IsInternetConnected()
      .then(() => {
        dispatch(
          setAsPrimaryRequest({
            vehicle_id: id,
          }),
        );
      })
      .catch(() => {
        Toast('Network connection problem');
      });
  };

  const VehicaleList = ({item, index}) => {
    return (
      <View
        key={index}
        style={{
          width: '100%',
          borderRadius: normalize(8),
          borderColor:
            item?.is_primary == 1 ? COLORS.yellow : COLORS.inactiveTab,
          borderWidth: normalize(1),
          marginBottom: normalize(8),
          paddingHorizontal: normalize(8),
          ...styles.faj,
        }}>
        <View>
          <Text
            style={{
              ...styles.txtR14,
              textAlign: 'left',
              marginVertical: normalize(1),
            }}>
            {item?.name}
          </Text>
          <Text
            style={{
              ...styles.txtR14,
              textAlign: 'left',
              marginVertical: normalize(1),
            }}>
            {item?.plate_no}
          </Text>
          <Text
            style={{
              ...styles.txtR14,
              textAlign: 'left',
              marginVertical: normalize(1),
            }}>
            {item?.vehicle_category_name}
          </Text>
        </View>
        {/* <View style={{alignItems: 'flex-end'}}> */}
          {/* <View style={{...styles.faj}}>
            <Text style={{...styles.txtR10}}>Set as Primary</Text>
            <TouchableOpacity onPress={() => onPrimaryPress(item?.id)}>
              <Image
                source={ICONS.RightCheck}
                style={{
                  ...styles.deleteIcon,
                  borderWidth: normalize(1),
                  borderColor: COLORS.inactiveTab,
                  borderRadius: normalize(50),
                  tintColor: item?.is_primary == 0 ? '#fff' : null,
                }}
              />
            </TouchableOpacity>
          </View> */}

          <TouchableOpacity onPress={() => onEditPress(item?.id)}>
            <Image source={ICONS.Edit} style={styles.deleteIcon} />
          </TouchableOpacity>

          {/* <TouchableOpacity onPress={() => onDeletePress(item?.uuid)}>
            <Image source={ICONS.Delete} style={styles.deleteIcon} />
          </TouchableOpacity> */}
        {/* </View> */}
      </View>
    );
  };

  // const removeV = index => {
  //   setVehicale(oldValues => {
  //     return oldValues.filter((_, i) => i !== index);
  //   });
  //   // Toast('Please Hit Update Button to Update Vehicale Info')
  // };
  // console.log('license', myVehicleListRes);

  return (
    <SafeAreaView style={styles.main}>
      <Loader visible={isProLoading} />
      <Header title={'Manage Vehicles'} />

      <ScrollView showsVerticalScrollIndicator={false}>
        <KeyboardAvoidingView>
          <Image
            style={styles.profilePic}
            source={{uri: getUserDetailRes?.profile_picture}}
          />

          <Text numberOfLines={2} style={styles.txtR14}>
            {getUserDetailRes?.full_name}
          </Text>

          <TextInputItem
            disable={true}
            title={'Choose City'}
            placeholder={'City Name'}
            placeholderTextColor={COLORS.inactiveTab}
            borderRadius={normalize(8)}
            borderColor={COLORS.inactive}
            textColor={COLORS.black}
            editable={false}
            fontFamily={FONTS.Regular}
            fontSize={normalize(12)}
            isRightIconVisible
            rightIcon={ICONS.DropDown}
            rightIconHeight={normalize(15)}
            rightIconWidth={normalize(15)}
            onPressRight={() => {
              setSelectedIndex(-1);
              setModalVisible(true);
            }}
            value={city?.name?.toString()}
            keyboardType={
              Platform.OS == 'ios' ? 'ascii-capable' : 'email-address'
            }
          />

          <TextInputItem
            disable={true}
            title={'Driving Licence No.'}
            placeholder={'12345678HH'}
            placeholderTextColor={COLORS.inactiveTab}
            borderRadius={normalize(8)}
            borderColor={COLORS.inactive}
            textColor={COLORS.black}
            fontFamily={FONTS.Regular}
            fontSize={normalize(12)}
            // isRightIconVisible
            // rightIcon={ICONS.Edit}
            // rightIconHeight={normalize(15)}
            // rightIconWidth={normalize(15)}
            value={license}
            onChangeText={e => setLicense(e)}
            keyboardType={
              Platform.OS == 'ios' ? 'ascii-capable' : 'email-address'
            }
          />
          <Button
            onPress={() => onUpdatePress()}
            title={'Update'}
            style1={{marginVertical: 0, marginVertical: normalize(15)}}
            style={{color: COLORS.white}}
          />

          <View style={{...styles.faj, marginTop: normalize(10)}}>
            <Text style={{...styles.txtR14, color: '#11893D'}}>
              Vehicle List
            </Text>
            <View style={styles.line} />
          </View>

          {/* <Button
            onPress={() => navigate('AddVehicle')}
            // onPress={() =>
            //   setVehicale(prev => [
            //     ...prev,
            //     {
            //       plate_no: '',
            //       name: '',
            //       seating_capacity: '',
            //       color: '',
            //       milage: '',
            //     },
            //   ])
            // }
            title={'Add New Car'}
            style1={{
              backgroundColor: COLORS.red,
              marginVertical: 0,
              marginTop: normalize(15),
              marginBottom: normalize(15),
            }}
            style={{color: COLORS.white}}
          /> */}

          {myVehicleListRes?.length > 0 ? null : (
            <TouchableOpacity
              style={[
                {
                  height: normalize(40),
                  width: '50%',
                  borderRadius: normalize(8),
                  backgroundColor: COLORS.yellow,
                  justifyContent: 'center',
                  alignItems: 'center',
                  alignSelf: 'flex-end',
                  // marginVertical: normalize(60),
                  marginBottom: normalize(20),
                },
              ]}
              onPress={() => {
                navigate('AddVehicle', {isUpdate: 1});
              }}>
              <Text
                style={[
                  {
                    fontFamily: FONTS.Regular,
                    fontSize: normalize(12),
                    color: '#fff',
                  },
                ]}>
                Add New Vehicle
              </Text>
            </TouchableOpacity>
          )}

          {myVehicleListRes?.length > 0 ? (
            myVehicleListRes?.map((item, index) => (
              <VehicaleList key={index} item={item} index={index} />
            ))
          ) : (
            <Text style={{...styles.txtR14}}>No Vehicle Added</Text>
          )}

          {/* {vehicles?.map((item, index) => {
            return (
              <View key={index}>
                <View style={{...styles.faj, marginTop: normalize(10)}}>
                  <Text style={{...styles.txtR14, color: '#11893D'}}>
                    Vehicle {index + 1}
                  </Text>
                  <View style={styles.line} />
                  <TouchableOpacity
                    onPress={() => {
                      item?.uuid
                        ? onDeletePress(item?.uuid, index)
                        : removeV(index);
                    }}>
                    <Image source={ICONS.DeleteRed} style={styles.deleteIcon} />
                  </TouchableOpacity>
                </View>

                <TextInputItem
                  title={'Car/ Bike No'}
                  placeholder={'Car/ Bike No'}
                  placeholderTextColor={COLORS.inactiveTab}
                  borderRadius={normalize(8)}
                  borderColor={COLORS.inactive}
                  textColor={COLORS.inactiveTab}
                  fontFamily={FONTS.Regular}
                  fontSize={normalize(12)}
                  value={item?.plate_no?.toString()}
                  onChangeText={e => {
                    handle_setValue('plate_no', index, e);
                  }}
                  keyboardType={
                    Platform.OS == 'ios' ? 'ascii-capable' : 'email-address'
                  }
                />

                <TextInputItem
                  title={'Car/ Bike Name'}
                  placeholder={'Car/ Bike Name'}
                  placeholderTextColor={COLORS.inactiveTab}
                  borderRadius={normalize(8)}
                  borderColor={COLORS.inactive}
                  textColor={COLORS.inactiveTab}
                  fontFamily={FONTS.Regular}
                  fontSize={normalize(12)}
                  value={item?.name?.toString()}
                  onChangeText={e => {
                    handle_setValue('name', index, e);
                  }}
                  keyboardType={
                    Platform.OS == 'ios' ? 'ascii-capable' : 'email-address'
                  }
                />
                <View style={styles.faj}>
                  <TextInputItem
                    title={'Sitting Capacity'}
                    placeholder={'0'}
                    editable={false}
                    placeholderTextColor={COLORS.inactiveTab}
                    borderRadius={normalize(8)}
                    borderColor={COLORS.inactive}
                    textColor={COLORS.inactiveTab}
                    fontFamily={FONTS.Regular}
                    fontSize={normalize(12)}
                    isRightIconVisible
                    rightIcon={ICONS.DropDown}
                    rightIconHeight={normalize(15)}
                    rightIconWidth={normalize(15)}
                    width={'48%'}
                    value={item?.seating_capacity?.toString()}
                    onPressRight={() => {
                      setSelectedIndex(index);
                      setModalVisible(true);
                    }}
                  />
                  <TextInputItem
                    title={'Colour'}
                    placeholder={'Enter Colour'}
                    placeholderTextColor={COLORS.inactiveTab}
                    borderRadius={normalize(8)}
                    borderColor={COLORS.inactive}
                    textColor={COLORS.inactiveTab}
                    fontFamily={FONTS.Regular}
                    fontSize={normalize(12)}
                    // isRightIconVisible
                    // rightIcon={ICONS.Edit}
                    // rightIconHeight={normalize(15)}
                    // rightIconWidth={normalize(15)}
                    width={'48%'}
                    value={item?.color?.toString()}
                    onChangeText={e => {
                      handle_setValue('color', index, e);
                    }}
                    keyboardType={
                      Platform.OS == 'ios' ? 'ascii-capable' : 'email-address'
                    }
                  />
                </View>

                <View style={styles.faj}>
                  <TextInputItem
                    title={'Car/ Bike Milage'}
                    keyboardType={'number-pad'}
                    placeholder={'0000'}
                    placeholderTextColor={COLORS.inactiveTab}
                    borderRadius={normalize(8)}
                    borderColor={COLORS.inactive}
                    textColor={COLORS.inactiveTab}
                    fontFamily={FONTS.Regular}
                    fontSize={normalize(12)}
                    width={'48%'}
                    value={item?.milage?.toString()}
                    onChangeText={e => {
                      const validated = e.match(/^(\d*\.{0,1}\d{0,2}$)/);
                      if (validated) {
                        handle_setValue('milage', index, e);
                      }

                      // handle_setValue('milage', index, e);
                    }}
                  />
                  <TextInputItem
                    title={'Vehicle Type'}
                    placeholder={'Select Type'}
                    editable={false}
                    placeholderTextColor={COLORS.inactiveTab}
                    borderRadius={normalize(8)}
                    borderColor={COLORS.inactive}
                    textColor={COLORS.inactiveTab}
                    fontFamily={FONTS.Regular}
                    fontSize={normalize(12)}
                    isRightIconVisible
                    rightIcon={ICONS.DropDown}
                    rightIconHeight={normalize(15)}
                    rightIconWidth={normalize(15)}
                    width={'48%'}
                    value={item?.category?.name?.toString()}
                    onPressRight={() => {
                      setModalVisible1(true);
                    }}
                  />
                </View>
              </View>
            );
          })} */}
          <View style={{height: normalize(50)}} />
        </KeyboardAvoidingView>
      </ScrollView>

      <Modal
        isVisible={modalVisible}
        animationIn="slideInUp"
        animationOut="slideOutDown"
        useNativeDriver={true}
        animationInTiming={500}
        animationOutTiming={500}
        backdropTransitionOutTiming={0}
        backdropColor="#000"
        backdropOpacity={0.7}
        style={{margin: 0}}
        onBackButtonPress={() => {
          setModalVisible(false);
        }}
        onBackdropPress={() => {
          setModalVisible(false);
        }}>
        <View style={styles.modalView}>
          {selectedIndex == -1 ? (
            <>
              <View>
                <TextInput
                  placeholder="Search Your City"
                  placeholderTextColor={'grey'}
                  style={styles.searchIput}
                  value={search}
                  onChangeText={e => {
                    setSearch(e),
                      dispatch(
                        cityListRequest({
                          country_id: 101,
                          city: e,
                        }),
                      );
                  }}
                />
              </View>
              <View
                style={{
                  height: '75%',
                }}>
                <FlatList
                  data={cityListRes}
                  keyExtractor={(item, index) => `${index}`}
                  showsVerticalScrollIndicator={false}
                  renderItem={({item, index}) => {
                    return (
                      <TouchableOpacity
                        onPress={() => {
                          setCity(item);
                          setModalVisible(false);
                        }}>
                        <Text style={styles.txtR14}>{item?.name}</Text>
                      </TouchableOpacity>
                    );
                  }}
                  contentContainerStyle={{
                    alignSelf: 'center',
                    borderRadius: normalize(10),
                  }}
                  ListEmptyComponent={
                    <Text
                      style={{
                        fontFamily: FONTS.Regular,
                        color: COLORS.black,
                        fontSize: normalize(12),
                        textAlign: 'center',
                        marginTop: normalize(10),
                      }}>
                      No City Found
                    </Text>
                  }
                />
              </View>
            </>
          ) : (
            <View
              style={{
                height: '80%',
              }}>
              <FlatList
                data={numberArr}
                showsVerticalScrollIndicator={false}
                renderItem={({item, index}) => {
                  return (
                    <TouchableOpacity
                      onPress={() => {
                        handle_setValue(
                          'seating_capacity',
                          selectedIndex,
                          item,
                        );
                        setModalVisible(false);
                      }}>
                      <Text style={styles.txtR14}>{item}</Text>
                    </TouchableOpacity>
                  );
                }}
                keyExtractor={(item, index) => index.toString()}
                contentContainerStyle={{
                  alignSelf: 'center',
                  borderRadius: normalize(10),
                }}
              />
            </View>
          )}
        </View>
      </Modal>

      <Modal
        isVisible={modalVisible1}
        animationIn="slideInUp"
        animationOut="slideOutDown"
        useNativeDriver={true}
        animationInTiming={500}
        animationOutTiming={500}
        backdropTransitionOutTiming={0}
        backdropColor="#000"
        backdropOpacity={0.7}
        style={{margin: 0}}
        onBackButtonPress={() => {
          setModalVisible1(false);
        }}
        onBackdropPress={() => {
          setModalVisible1(false);
        }}>
        <View
          style={{
            ...styles.modalView,
            height: Dimensions.get('window').height * 0.5,
          }}>
          <View
            style={{
              height: '80%',
            }}>
            <FlatList
              data={getVehicleTypeRes}
              showsVerticalScrollIndicator={false}
              renderItem={({item, index}) => {
                return (
                  <TouchableOpacity
                    style={{flexDirection: 'row', alignItems: 'center'}}
                    onPress={() => {
                      handle_setValue('category', selectedIndex, item);
                      setModalVisible1(false);
                    }}>
                    <Image
                      source={{uri: item?.image}}
                      style={{
                        height: normalize(26),
                        width: normalize(26),
                        resizeMode: 'contain',
                        marginRight: normalize(10),
                      }}
                    />
                    <Text style={styles.txtR14}>{item?.name}</Text>
                  </TouchableOpacity>
                );
              }}
              keyExtractor={(item, index) => index.toString()}
              contentContainerStyle={{
                alignSelf: 'center',
                borderRadius: normalize(10),
              }}
              ListEmptyComponent={
                <Text
                  style={{
                    fontFamily: FONTS.Regular,
                    color: COLORS.black,
                    fontSize: normalize(12),
                    textAlign: 'center',
                  }}>
                  No Data Found
                </Text>
              }
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default ManageVehicles;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: normalize(18),
  },
  profilePic: {
    height: normalize(65),
    width: normalize(65),
    borderRadius: normalize(100),
    alignSelf: 'center',
    marginTop: normalize(24),
  },
  txtR14: {
    fontFamily: FONTS.Regular,
    color: COLORS.black,
    fontSize: normalize(14),
    textAlign: 'center',
    marginVertical: normalize(5),
  },
  txtR10: {
    fontFamily: FONTS.Regular,
    color: COLORS.black,
    fontSize: normalize(10),
  },
  fa: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: normalize(10),
  },
  faj: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  txtMB: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(16),
    color: '#262628',
    textAlign: 'center',
  },
  line: {
    height: normalize(1),
    backgroundColor: '#70707070',
    width: '60%',
    marginLeft: normalize(15),
  },
  searchIput: {
    fontFamily: FONTS.Regular,
    color: COLORS.black,
    fontSize: normalize(14),
    height: normalize(40),
    borderWidth: normalize(1),
    borderColor: COLORS.boder,
    borderRadius: normalize(10),
    paddingHorizontal: normalize(10),
    marginVertical: normalize(10),
  },
  modalView: {
    backgroundColor: COLORS.white,
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: Dimensions.get('window').height * 0.6,
    borderTopRightRadius: normalize(12),
    borderTopLeftRadius: normalize(12),
    paddingHorizontal: normalize(20),
    justifyContent: 'center',
  },
  deleteIcon: {
    height: normalize(16),
    width: normalize(16),
    resizeMode: 'contain',

    margin: normalize(8),
  },
});
