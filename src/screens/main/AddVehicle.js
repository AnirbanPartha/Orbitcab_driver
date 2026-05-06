import {
  Dimensions,
  FlatList,
  Image,
  ImageBackground,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {COLORS, FONTS, ICONS, IMAGES} from '../../themes/Themes';
import Header from '../../components/Header';
import TextInputItem from '../../components/TextInputItem';
import normalize from '../../utils/helpers/normalize';
import Button from '../../components/Button';
import {useDispatch, useSelector} from 'react-redux';
import {
  cityListRequest,
  deleteVehiclesRequest,
  getVehicleBrandRequest,
  getVehicleTypeRequest,
  getVehiclesRequest,
  updateVehiclesRequest,
  updateVimageRequest,
  uploadDocRequest,
} from '../../redux/reducer/ProfileReducer';
import Modal from 'react-native-modal';
import Toast from '../../utils/helpers/Toast';
import IsInternetConnected from '../../utils/helpers/IsInternetConnected';
import Loader from '../../utils/helpers/Loader';
import {AvoidSoftInput} from 'react-native-avoid-softinput';
import {useFocusEffect} from '@react-navigation/native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import CamDocPicker from '../../components/CamDocPicker';
import { SafeAreaView } from 'react-native-safe-area-context';

const AddVehicles = ({route}) => {
  console.log('38', route?.params?.isUpdate);
  const dispatch = useDispatch();
  const scrollViewRef = useRef();

  const {isProLoading, getVehicleTypeRes, getVDetailsRes, getVehicleBrandRes} =
    useSelector(e => e.ProfileReducer);
  const {checkDocumentRes, loading} = useSelector(e => e.AuthReducer);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisible1, setModalVisible1] = useState(false);
  const [modalVisible2, setModalVisible2] = useState(false);
  const [modalVisible3, setModalVisible3] = useState(false);
  const [modalVisible4, setModalVisible4] = useState(false);

  const [nmbr, setNmbr] = useState('');
  const [name, setName] = useState('');
  const [capa, setCapa] = useState('');
  const [color, setColor] = useState('');
  const [milage, setMilage] = useState('');
  const [subtype, setSubType] = useState('');
  const [brand, setBrand] = useState('');
  const [type, setType] = useState('');
  const [model, setModel] = useState('');
  const [search, setSearch] = useState('');

  const [cam, setCam] = useState(false);
  const [type1, setType1] = useState(0);
  const [docOne, setDocOne] = useState(null);
  const [docTwo, setDocTwo] = useState(null);

  // const handle_setValue = (flied, index, value) => {
  //   let array = [...vehicles];
  //   array[index] = {...array[index], [flied]: value};
  //   setVehicale(array);
  // };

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

  useEffect(() => {
    IsInternetConnected()
      .then(() => {
        dispatch(getVehicleTypeRequest());
      })
      .catch(() => {
        Toast('Network connection problem');
      });
  }, []);

  const onAddPress = () => {
    if (nmbr == '') {
      Toast('Please Enter Vehicle No');
    } else if (color == '') {
      Toast('Please Enter Vehicle Color');
    } else if (milage == '') {
      Toast('Please Enter Vehicle Mileage');
    } else if (type == '') {
      Toast('Please Enter Vehicle Type ');
    } else if (subtype == '') {
      Toast('Please Enter Vehicle Sub-Type ');
    } else if (brand == '') {
      Toast('Please Enter Vehicle Brand ');
    } else if (model == '') {
      Toast('Please Enter Vehicle Model ');
    } else if (capa == '') {
      Toast('Please Enter Seating Capacity');
    } else if (docOne == null) {
      Toast('Please Upload Front side');
    } else if (checkDocumentRes?.vehicle_documents[0]?.uri == docOne?.uri) {
      Toast(
        'Upload a new Front side document to replace the previous document',
      );
    } else if (docTwo == null) {
      Toast('Please Upload Back side');
    } else if (checkDocumentRes?.vehicle_documents[1]?.uri == docTwo?.uri) {
      Toast('Upload a new Back side document to replace the previous document');
    } else {
      let formData = new FormData();

      formData.append('vehicle_document_front', docOne);
      formData.append('vehicle_document_back', docTwo);

      IsInternetConnected()
        .then(() => {
          dispatch(uploadDocRequest(formData));

          dispatch(
            updateVehiclesRequest({
              vehicle_id: '', //route?.params ? getVDetailsRes?.id :
              plate_no: nmbr,
              name: '',
              seating_capacity: capa,
              color: color,
              milage: milage,
              category_id: subtype?.id,
              type: type?.slug,
              brand_id: brand?.id,
              model_id: model?.id,
            }),
          );
        })
        .catch(() => {
          Toast('Network connection problem');
        });
    }
  };
  const onUpdatePress = () => {
    if (nmbr == '') {
      Toast('Please Enter Vehicle No');
    }
    //  else if (name == '') {
    //   Toast('Please Enter Vehicle Name');
    // }
    else if (color == '') {
      Toast('Please Enter Vehicle Color');
    } else if (milage == '') {
      Toast('Please Enter Vehicle Mileage');
    } else if (type == '') {
      Toast('Please Enter Vehicle Type ');
    } else if (subtype == '') {
      Toast('Please Enter Vehicle Sub-Type ');
    } else if (brand == '') {
      Toast('Please Enter Vehicle Brand ');
    } else if (model == '') {
      Toast('Please Enter Vehicle Model ');
    } else if (capa == '') {
      Toast('Please Enter Seating Capacity');
    } else if (docOne == null) {
      Toast('Please Upload Front side');
    } else if (getVDetailsRes?.vehicle_document_front == docOne?.uri) {
      Toast(
        'Upload a new Front side document to replace the previous document',
      );
    } else if (docTwo == null) {
      Toast('Please Upload Back side');
    } else if (getVDetailsRes?.vehicle_document_back == docTwo?.uri) {
      Toast('Upload a new Back side document to replace the previous document');
    } else {
      let formData = new FormData();

      formData.append('vehicle_document_front', docOne);
      formData.append('vehicle_document_back', docTwo);

      IsInternetConnected()
        .then(() => {
          dispatch(updateVimageRequest(formData));

          dispatch(
            updateVehiclesRequest({
              vehicle_id: getVDetailsRes?.id, //route?.params ? getVDetailsRes?.id :
              plate_no: nmbr,
              name: '',
              seating_capacity: capa,
              color: color,
              milage: milage,
              category_id: subtype?.id,
              type: type?.slug,
              brand_id: brand?.id,
              model_id: model?.id,
            }),
          );
        })
        .catch(() => {
          Toast('Network connection problem');
        });
    }
  };

  //   const onDeletePress = (id, index) => {
  //     IsInternetConnected()
  //       .then(() => {
  //         dispatch(
  //           deleteVehiclesRequest({
  //             uuid: id,
  //           }),
  //         );
  //       })
  //       .catch(() => {
  //         Toast('Network connection problem');
  //       });
  //   };

  useFocusEffect(
    useCallback(() => {
      if (Platform.OS === 'android') {
        AvoidSoftInput.setAdjustNothing();
        AvoidSoftInput.setEnabled(true);
      }
      return () => {
        if (Platform.OS === 'android') {
          AvoidSoftInput.setEnabled(false);
          AvoidSoftInput.setAdjustResize();
        }
      };
    }, []),
  );

  const onSelectPress = (typeid, brandid, modelid) => {
    IsInternetConnected()
      .then(() => {
        dispatch(
          getVehicleTypeRequest({
            vehicle_type: typeid ? typeid : '',
            brand: brandid ? brandid : '',
            model: modelid ? modelid : '',
          }),
        );
      })
      .catch(() => {
        Toast('Network connection problem');
      });
  };

  useMemo(() => {
    if (
      getVehicleTypeRes?.milage &&
      getVehicleTypeRes?.seating_capacity &&
      getVehicleTypeRes?.vehicles_sub_type
    ) {
      setSubType(
        getVehicleTypeRes?.vehicles_sub_type == ''
          ? ''
          : getVehicleTypeRes?.vehicles_sub_type,
      );
      setCapa(
        getVehicleTypeRes?.seating_capacity == ''
          ? ''
          : String(getVehicleTypeRes?.seating_capacity),
      );
      setMilage(
        getVehicleTypeRes?.milage == ''
          ? ''
          : String(getVehicleTypeRes?.milage),
      );
    }
  }, [getVehicleTypeRes]);

  const [isKeyboardVisible, setKeyboardVisible] = useState(false);
  const [keyboardHeight, setKeyboardHeight] = useState(0);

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

  useMemo(() => {
    setDocOne(checkDocumentRes?.vehicle_documents?.[0]);
    setDocTwo(checkDocumentRes?.vehicle_documents?.[1]);
  }, [checkDocumentRes]);

  useEffect(() => {
    // Scroll to bottom whenever messages change
    if (isKeyboardVisible) {
      scrollViewRef.current.scrollToEnd({animated: true});
    }
  }, [isKeyboardVisible]);

  useMemo(() => {
    if (route?.params?.isUpdate == 1) {
      setNmbr(getVDetailsRes?.plate_no);
      setName(getVDetailsRes?.name);
      setCapa(String(getVDetailsRes?.seating_capacity));
      setColor(getVDetailsRes?.color);
      setMilage(String(getVDetailsRes?.milage));
      setType({
        slug: getVDetailsRes?.vehicle_slug,
        name: getVDetailsRes?.vehicle_category_name,
        id: getVDetailsRes?.vehicle_category_id,
      });
      setSubType(getVDetailsRes?.category);
      setBrand(getVDetailsRes?.brand);
      setModel(getVDetailsRes?.model);
      setDocOne({uri: getVDetailsRes?.vehicle_document_front});
      setDocTwo({uri: getVDetailsRes?.vehicle_document_back});
    } else {
      setNmbr('');
      setName('');
      setCapa('');
      setColor('');
      setMilage('');
      setType('');
      setSubType('');
      setBrand('');
      setModel('');
    }
  }, [getVDetailsRes]);

  console.log('360', docOne);

  return (
    <SafeAreaView style={styles.main}>
      <Loader visible={isProLoading} />
      <Header title={'Add Vehicles'} />

      <View style={{flex: 0.88}}>
        <ScrollView ref={scrollViewRef} showsVerticalScrollIndicator={false}>
          <Text
            style={{
              fontSize: normalize(14),
              color: COLORS.black,
              fontFamily: FONTS.Regular,
              marginLeft: normalize(14),
              marginTop: normalize(10),
              marginBottom: normalize(10),
            }}>
            Upload Vehicle Image
          </Text>

          <TouchableOpacity
            // disabled={route?.params?.apvstatus == true}
            style={styles.imgCon}
            onPress={() => {
              setType1(0);
              setCam(true);
            }}>
            {docOne == null ? (
              <>
                <Image source={ICONS.DrivingLicense} style={styles.drImg} />
                <Text style={styles.txtM14}>Upload Front Side</Text>
              </>
            ) : (
              <>
                {docOne?.type == 'application/pdf' ? (
                  <>
                    <Image source={ICONS.Pdf} style={styles.pdf} />
                    <Text style={styles.txtM14}>{docOne?.name}</Text>
                  </>
                ) : (
                  <Image
                    source={{uri: docOne?.uri ? docOne?.uri : docOne?.[0]?.uri}}
                    style={styles.img}
                  />
                )}
              </>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            // disabled={route?.params?.apvstatus == true}
            style={styles.imgCon}
            onPress={() => {
              setType1(1);
              setCam(true);
            }}>
            {docTwo == null ? (
              <>
                <Image source={ICONS.DrivingLicense} style={styles.drImg} />
                <Text style={styles.txtM14}>Upload Back Side</Text>
              </>
            ) : (
              <>
                {docTwo?.type == 'application/pdf' ? (
                  <>
                    <Image source={ICONS.Pdf} style={styles.pdf} />
                    <Text style={styles.txtM14}>{docTwo?.name}</Text>
                  </>
                ) : (
                  <Image
                    source={{uri: docTwo?.uri ? docTwo?.uri : docTwo?.[0]?.uri}}
                    style={styles.img}
                  />
                )}
              </>
            )}
          </TouchableOpacity>

          <View style={{marginTop: normalize(0)}}>
            <TextInputItem
              disable={false}
              onConPress={() => {
                setModalVisible1(true);
              }}
              title={'Vehicle Type'}
              placeholder={'Select'}
              editable={false}
              placeholderTextColor={COLORS.inactiveTab}
              borderRadius={normalize(8)}
              borderColor={COLORS.inactive}
              textColor={COLORS.black}
              fontFamily={FONTS.Regular}
              fontSize={normalize(12)}
              isRightIconVisible
              rightIcon={ICONS.DropDown}
              rightIconHeight={normalize(15)}
              rightIconWidth={normalize(15)}
              width={'100%'}
              value={type?.name}
              // onPressRight={() => {
              //   setModalVisible1(true);
              // }}
            />

            <TextInputItem
              disable={false}
              onConPress={() => {
                if (type == '') {
                  Toast('Please Select Vehicle Type');
                } else {
                  setModalVisible2(true);
                }
              }}
              title={'Brand'}
              placeholder={'Select'}
              editable={false}
              placeholderTextColor={COLORS.inactiveTab}
              borderRadius={normalize(8)}
              borderColor={COLORS.inactive}
              textColor={COLORS.black}
              fontFamily={FONTS.Regular}
              fontSize={normalize(12)}
              isRightIconVisible
              rightIcon={ICONS.DropDown}
              rightIconHeight={normalize(15)}
              rightIconWidth={normalize(15)}
              width={'100%'}
              value={brand?.name}
              // onPressRight={() => {
              //   // setSelectedIndex(index);
              //   setModalVisible(true);
              // }}
            />

            <TextInputItem
              disable={false}
              onConPress={() => {
                if (brand == '') {
                  Toast('Please Select Vehicle Brand');
                } else {
                  setModalVisible4(true);
                }
              }}
              title={'Model Name'}
              placeholder={'Select'}
              editable={false}
              placeholderTextColor={COLORS.inactiveTab}
              borderRadius={normalize(8)}
              borderColor={COLORS.inactive}
              textColor={COLORS.black}
              fontFamily={FONTS.Regular}
              fontSize={normalize(12)}
              isRightIconVisible
              rightIcon={ICONS.DropDown}
              rightIconHeight={normalize(15)}
              rightIconWidth={normalize(15)}
              width={'100%'}
              value={
                model !== '' &&
                `${model?.model}${model?.is_ev === 1 ? ' (EV)' : ''}`
              }
              // value={model?.model} {model?.is_ev==1 ? '(EV)' : ''}
              // onPressRight={() => {
              //   // setSelectedIndex(index);
              //   setModalVisible(true);
              // }}
            />

            <TextInputItem
              disable={true}
              // onConPress={() => {
              //   if (type == '') {
              //     Toast('Please Select Vehicle Type');
              //   } else {
              //     setModalVisible3(true);
              //   }
              // }}
              title={'Vehicle Sub-Type'}
              placeholder={'Select'}
              editable={false}
              placeholderTextColor={COLORS.inactiveTab}
              borderRadius={normalize(8)}
              borderColor={COLORS.inactive}
              textColor={COLORS.black}
              fontFamily={FONTS.Regular}
              fontSize={normalize(12)}
              // isRightIconVisible
              // rightIcon={ICONS.DropDown}
              // rightIconHeight={normalize(15)}
              // rightIconWidth={normalize(15)}
              width={'100%'}
              value={subtype?.name}
              // onPressRight={() => {
              //   // setSelectedIndex(index);
              //   setModalVisible(true);
              // }}
            />

            <TextInputItem
              disable={true}
              title={'Vehicle No'}
              placeholder={'Vehicle No'}
              placeholderTextColor={COLORS.inactiveTab}
              borderRadius={normalize(8)}
              borderColor={COLORS.inactive}
              textColor={COLORS.black}
              fontFamily={FONTS.Regular}
              fontSize={normalize(12)}
              value={nmbr}
              onChangeText={e => {
                setNmbr(e);
              }}
              keyboardType={
                Platform.OS == 'ios' ? 'ascii-capable' : 'email-address'
              }
            />

            <View style={styles.faj}>
              <TextInputItem
                disable={true}
                title={'Color'}
                placeholder={'Vehicle Color'}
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
                width={'48%'}
                //   value={item?.color?.toString()}
                //   onChangeText={e => {
                //     handle_setValue('color', index, e);
                //   }}
                value={color}
                onChangeText={e => {
                  setColor(e);
                }}
                keyboardType={
                  Platform.OS == 'ios' ? 'ascii-capable' : 'email-address'
                }
              />
              <TextInputItem
                disable={true}
                editable={false}
                title={'Vehicle Mileage'}
                keyboardType={'number-pad'}
                placeholder={'0000'}
                placeholderTextColor={COLORS.inactiveTab}
                borderRadius={normalize(8)}
                borderColor={COLORS.inactive}
                textColor={COLORS.black}
                fontFamily={FONTS.Regular}
                fontSize={normalize(12)}
                width={'48%'}
                //   value={item?.milage?.toString()}
                //   onChangeText={e => {
                //     const validated = e.match(/^(\d*\.{0,1}\d{0,2}$)/);
                //     if (validated) {
                //       handle_setValue('milage', index, e);
                //     }

                // handle_setValue('milage', index, e);
                //   }}
                value={milage}
                onChangeText={e => {
                  const validated = e.match(/^(\d*\.{0,1}\d{0,2}$)/);
                  if (validated) {
                    setMilage(e);
                  }
                }}
              />
            </View>

            <TextInputItem
              disable={true}
              // onConPress={() => setModalVisible(true)}
              title={'Seating Capacity'}
              placeholder={'0'}
              editable={false}
              placeholderTextColor={COLORS.inactiveTab}
              borderRadius={normalize(8)}
              borderColor={COLORS.inactive}
              textColor={COLORS.black}
              fontFamily={FONTS.Regular}
              fontSize={normalize(12)}
              // isRightIconVisible
              // rightIcon={ICONS.DropDown}
              // rightIconHeight={normalize(15)}
              // rightIconWidth={normalize(15)}
              width={'100%'}
              value={capa}
              // onPressRight={() => {
              //   // setSelectedIndex(index);
              //   setModalVisible(true);
              // }}
            />

            {/* <TextInputItem
              disable={true}
              title={'Vehicle Name'}
              placeholder={'Car/ Bike Name'}
              placeholderTextColor={COLORS.inactiveTab}
              borderRadius={normalize(8)}
              borderColor={COLORS.inactive}
              textColor={COLORS.black}
              fontFamily={FONTS.Regular}
              fontSize={normalize(12)}
              value={name}
              onChangeText={e => {
                setName(e);
              }}
              keyboardType={
                Platform.OS == 'ios' ? 'ascii-capable' : 'email-address'
              }
            /> */}
          </View>

          <View
            style={{
              height: isKeyboardVisible ? keyboardHeight - normalize(60) : 0,
            }}
          />
        </ScrollView>
      </View>

      <View
        style={{
          position: 'absolute',
          width: '100%',
          bottom: normalize(20),
          alignItems: 'center',
          alignSelf: 'center',
        }}>
        <Button
          onPress={() =>
            route?.params?.isUpdate == 1 ? onUpdatePress() : onAddPress()
          }
          title={
            route?.params?.isUpdate == 1 ? 'Update Vehicle' : 'Add New Vehicle'
          } // route?.params ? 'Update Vehicle' :
          style1={{
            backgroundColor: COLORS.red,
            marginVertical: 0,
            marginTop: normalize(15),
          }}
          style={{color: COLORS.white}}
        />
      </View>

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
          <View
            style={{
              height: '90%',
            }}>
            <FlatList
              data={numberArr}
              showsVerticalScrollIndicator={false}
              renderItem={({item, index}) => {
                return (
                  <TouchableOpacity
                    style={{
                      backgroundColor: COLORS.inactive,
                      width: Dimensions.get('window').width * 0.85,
                      borderRadius: normalize(8),
                      marginBottom: normalize(8),
                    }}
                    onPress={() => {
                      setCapa(item);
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
              data={getVehicleTypeRes?.vehicles_type}
              showsVerticalScrollIndicator={false}
              renderItem={({item, index}) => {
                return (
                  <TouchableOpacity
                    style={{
                      backgroundColor: COLORS.inactive,
                      width: Dimensions.get('window').width * 0.85,
                      borderRadius: normalize(8),
                      marginBottom: normalize(8),
                      flexDirection: 'row',
                      alignItems: 'center',
                      paddingHorizontal: normalize(10),
                    }}
                    onPress={() => {
                      setType(item);
                      setModalVisible1(false);
                      onSelectPress(item?.id);
                      setSubType('');
                      setBrand('');
                      setModel('');
                    }}>
                    <Text numberOfLines={1} style={styles.txtR14}>
                      {item?.name}
                    </Text>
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

      <Modal
        isVisible={modalVisible2}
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
          setModalVisible2(false);
        }}
        onBackdropPress={() => {
          setModalVisible2(false);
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
              data={getVehicleTypeRes?.brand}
              showsVerticalScrollIndicator={false}
              renderItem={({item, index}) => {
                return (
                  <TouchableOpacity
                    style={{
                      backgroundColor: COLORS.inactive,
                      width: Dimensions.get('window').width * 0.85,
                      borderRadius: normalize(8),
                      marginBottom: normalize(8),
                      flexDirection: 'row',
                      alignItems: 'center',
                      paddingHorizontal: normalize(10),
                    }}
                    onPress={() => {
                      setBrand(item);
                      setModalVisible2(false);
                      onSelectPress(type?.id, item?.id);
                      setModel('');
                      setSubType('');
                    }}>
                    <Text numberOfLines={1} style={styles.txtR14}>
                      {item?.name}
                    </Text>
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

      {/* <Modal
        isVisible={modalVisible3}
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
          setModalVisible3(false);
        }}
        onBackdropPress={() => {
          setModalVisible3(false);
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
              data={getVehicleTypeRes?.vehicles_sub_type}
              showsVerticalScrollIndicator={false}
              renderItem={({item, index}) => {
                return (
                  <TouchableOpacity
                    style={{
                      backgroundColor: COLORS.inactive,
                      width: Dimensions.get('window').width * 0.85,
                      borderRadius: normalize(8),
                      marginBottom: normalize(8),
                      flexDirection: 'row',
                      alignItems: 'center',
                      paddingHorizontal: normalize(10),
                    }}
                    onPress={() => {
                      setSubType(item);
                      setModalVisible3(false);
                      onSelectPress(type?.id, item?.id);
                      setBrand('');
                      setModel('');
                    }}>
                    <Image
                      source={{uri: item?.img}}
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
      </Modal> */}

      <Modal
        isVisible={modalVisible4}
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
          setModalVisible4(false);
        }}
        onBackdropPress={() => {
          setModalVisible4(false);
        }}>
        <View
          style={{
            ...styles.modalView,
            height: Dimensions.get('window').height * 0.6,
          }}>
          <View
            style={{
              height: '80%',
            }}>
            <FlatList
              data={getVehicleTypeRes?.model}
              showsVerticalScrollIndicator={false}
              ListHeaderComponent={
                <View
                  style={{
                    height: normalize(40),
                    width: Dimensions.get('window').width * 0.85,
                    borderRadius: normalize(8),
                    backgroundColor: COLORS.inactiveTab,
                    marginBottom: normalize(10),
                  }}>
                  <TextInput
                    placeholder="Search"
                    placeholderTextColor={COLORS.inactive}
                    style={{...styles.searchIput}}
                    value={search}
                    onChangeText={e => setSearch(e)}
                  />
                </View>
              }
              renderItem={({item, index}) => {
                if (search === '') {
                  return (
                    <TouchableOpacity
                      style={{
                        backgroundColor: COLORS.inactive,
                        width: Dimensions.get('window').width * 0.85,
                        borderRadius: normalize(8),
                        marginBottom: normalize(8),
                        flexDirection: 'row',
                        alignItems: 'center',
                        paddingHorizontal: normalize(10),
                      }}
                      onPress={() => {
                        setModel(item);
                        setModalVisible4(false);
                        onSelectPress(type?.id, brand?.id, item?.id);
                        setSubType('');
                      }}>
                      <Text numberOfLines={1} style={styles.txtR14}>
                        {item?.model} {item?.is_ev == 1 ? '(EV)' : ''}
                      </Text>
                    </TouchableOpacity>
                  );
                }
                if (
                  item?.model?.toLowerCase()?.includes(search?.toLowerCase())
                ) {
                  return (
                    <TouchableOpacity
                      style={{
                        backgroundColor: COLORS.inactive,
                        width: Dimensions.get('window').width * 0.85,
                        borderRadius: normalize(8),
                        marginBottom: normalize(8),
                        flexDirection: 'row',
                        alignItems: 'center',
                        paddingHorizontal: normalize(10),
                      }}
                      onPress={() => {
                        setModel(item);
                        setModalVisible4(false);
                        onSelectPress(type?.id, brand?.id, item?.id);
                        setSubType('');
                      }}>
                      <Text numberOfLines={1} style={styles.txtR14}>
                        {item?.model}
                      </Text>
                    </TouchableOpacity>
                  );
                }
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


      <CamDocPicker
        visible={cam}
        onBackdropPress={() => setCam(false)}
        onPressCamera={val => {
          type1 == 0 ? setDocOne(val) : setDocTwo(val);
        }}
        onPressGallery={val => {
          type1 == 0 ? setDocOne(val) : setDocTwo(val);
        }}
      />
    </SafeAreaView>
  );
};

export default AddVehicles;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: normalize(18),
  },
  img: {
    height: normalize(140),
    width: '100%',
  },
  imgCon: {
    height: normalize(140),
    width: '100%',
    backgroundColor: '#E1E1E1',
    borderRadius: normalize(14),
    marginBottom: normalize(20),
    justifyContent: 'center',
    alignItems: 'center',

    overflow: 'hidden',
  },
  txtM14: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(12),
    color: '#434343',
    marginTop: normalize(5),
  },
  drImg: {
    height: normalize(75),
    width: normalize(110),
    resizeMode: 'contain',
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
    // borderWidth: normalize(1),
    // borderColor: COLORS.boder,
    borderRadius: normalize(10),
    paddingHorizontal: normalize(10),
    // marginVertical: normalize(10),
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
    height: normalize(14),
    width: normalize(14),
    resizeMode: 'contain',
  },
});
