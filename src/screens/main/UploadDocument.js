// import {
//   FlatList,
//   Image,
//   ImageBackground,
//   SafeAreaView,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import React, {useState} from 'react';
// import Header from '../../components/Header';
// import {COLORS, FONTS, ICONS} from '../../themes/Themes';
// import normalize from '../../utils/helpers/normalize';
// import DocumentPicker from 'react-native-document-picker';
// import Button from '../../components/Button';
// import Toast from '../../utils/helpers/Toast';
// import IsInternetConnected from '../../utils/helpers/IsInternetConnected';
// import {uploadDocRequest} from '../../redux/reducer/ProfileReducer';
// import {useDispatch, useSelector} from 'react-redux';
// import Loader from '../../utils/helpers/Loader';

// const UploadDocument = () => {
//   const dispatch = useDispatch();
//   const {isProLoading} = useSelector(e => e.ProfileReducer);
//   const [license, setLicense] = useState([]);
//   const [vdetails, setVDetails] = useState([]);
//   const [addhar, setAddhar] = useState([]);
//   const [noc, setNoc] = useState([]);

//   const onUploadPress = async count => {
//     try {
//       const doc = await DocumentPicker.pickSingle({
//         allowMultiSelection: false,
//         type: [DocumentPicker.types.pdf],
//       });
//       if (count == 1) {
//         setLicense(prev => [...prev, doc]);
//       } else if (count == 2) {
//         setVDetails(prev => [...prev, doc]);
//       } else if (count == 3) {
//         setAddhar(prev => [...prev, doc]);
//       } else {
//         setNoc(prev => [...prev, doc]);
//       }
//       console.log('32', doc);
//     } catch (error) {
//       if (DocumentPicker.isCancel(error)) {
//         console.log(err);
//       } else {
//         console.log(error);
//       }
//     }
//   };

//   const removeLic = index => {
//     setLicense(oldValues => {
//       return oldValues.filter((_, i) => i !== index);
//     });
//   };
//   const removeVD = index => {
//     setVDetails(oldValues => {
//       return oldValues.filter((_, i) => i !== index);
//     });
//   };
//   const removeAD = index => {
//     setAddhar(oldValues => {
//       return oldValues.filter((_, i) => i !== index);
//     });
//   };
//   const removeNOC = index => {
//     setNoc(oldValues => {
//       return oldValues.filter((_, i) => i !== index);
//     });
//   };

//   const onUpDoc = () => {
//     if (license?.length < 1 && vdetails?.length < 1) {
//       Toast('Please Upload License and Vehicle details');
//     } else {
//       let formData = new FormData();

//       license?.length > 0 &&
//         license?.map((e, i) => formData.append('licence_documents[]', e));
//       vdetails?.length > 0 &&
//         vdetails?.map((e, i) => formData.append('vehicle_documents[]', e));
//       addhar?.length > 0 &&
//         addhar?.map((e, i) => formData.append('aadhar_documents[]', e));
//       noc?.length > 0 &&
//         noc?.map((e, i) => formData.append('noc_documents[]', e));

//       // console.log('70',formData)

//       IsInternetConnected()
//         .then(() => {
//           dispatch(uploadDocRequest(formData));
//         })
//         .catch(() => {
//           Toast('Network connection issue');
//         });
//     }
//   };

//   // console.log('license', license, vdetails);

//   return (
//     <SafeAreaView style={styles.main}>
//       <Loader visible={isProLoading} />
//       <Header title={'Upload Document'} />

//       <ScrollView showsVerticalScrollIndicator={false}>
//         <Text style={{...styles.txtRB, marginTop: normalize(25)}}>
//           Submit documents related to identity proof like a valid driving
//           license.
//         </Text>

//         <View
//           style={{
//             width: '100%',
//             marginTop: normalize(20),
//             flexDirection: 'row',
//           }}>
//           <View style={{width: '55%'}}>
//             <TouchableOpacity
//               style={styles.UpCon}
//               onPress={() => {
//                 onUploadPress(1);
//               }}>
//               <Image source={ICONS.Share} style={styles.uploadbtn} />
//               <Text style={styles.txtRB}>Upload Document</Text>
//             </TouchableOpacity>
//           </View>

//           <View style={styles.rightCon}>
//             <FlatList
//               data={license}
//               numColumns={2}
//               renderItem={({item, index}) => {
//                 return (
//                   <View style={styles.pdfCon}>
//                     <View>
//                       <Image style={styles.backImg} source={ICONS.Pdf} />
//                       <TouchableOpacity
//                         style={styles.MinusBtn}
//                         onPress={() => removeLic(index)}>
//                         <Image style={styles.min} source={ICONS.Minus} />
//                       </TouchableOpacity>
//                     </View>
//                   </View>
//                 );
//               }}
//             />
//           </View>
//         </View>

//         <Text style={{...styles.txtRB, marginTop: normalize(25)}}>
//           Provision to upload/submit vehicle details along with valid vehicle
//           registration certificate document
//         </Text>

//         <View
//           style={{
//             width: '100%',
//             marginTop: normalize(20),
//             flexDirection: 'row',
//           }}>
//           <View style={{width: '55%'}}>
//             <TouchableOpacity
//               style={styles.UpCon}
//               onPress={() => {
//                 onUploadPress(2);
//               }}>
//               <Image source={ICONS.Share} style={styles.uploadbtn} />
//               <Text style={styles.txtRB}>Upload Document</Text>
//             </TouchableOpacity>
//           </View>

//           <View style={styles.rightCon}>
//             <FlatList
//               data={vdetails}
//               numColumns={2}
//               renderItem={({item, index}) => {
//                 return (
//                   <View style={styles.pdfCon}>
//                     <View>
//                       <Image style={styles.backImg} source={ICONS.Pdf} />
//                       <TouchableOpacity
//                         style={styles.MinusBtn}
//                         onPress={() => removeVD(index)}>
//                         <Image style={styles.min} source={ICONS.Minus} />
//                       </TouchableOpacity>
//                     </View>
//                   </View>
//                 );
//               }}
//             />
//           </View>
//         </View>

//         <Text style={{...styles.txtRB, marginTop: normalize(25)}}>
//           Upload your Addhar Card
//         </Text>

//         <View
//           style={{
//             width: '100%',
//             marginTop: normalize(20),
//             flexDirection: 'row',
//           }}>
//           <View style={{width: '55%'}}>
//             <TouchableOpacity
//               style={styles.UpCon}
//               onPress={() => {
//                 onUploadPress(3);
//               }}>
//               <Image source={ICONS.Share} style={styles.uploadbtn} />
//               <Text style={styles.txtRB}>Upload Document</Text>
//             </TouchableOpacity>
//           </View>

//           <View style={styles.rightCon}>
//             <FlatList
//               data={addhar}
//               numColumns={2}
//               renderItem={({item, index}) => {
//                 return (
//                   <View style={styles.pdfCon}>
//                     <View>
//                       <Image style={styles.backImg} source={ICONS.Pdf} />
//                       <TouchableOpacity
//                         style={styles.MinusBtn}
//                         onPress={() => removeAD(index)}>
//                         <Image style={styles.min} source={ICONS.Minus} />
//                       </TouchableOpacity>
//                     </View>
//                   </View>
//                 );
//               }}
//             />
//           </View>
//         </View>

//         <Text style={{...styles.txtRB, marginTop: normalize(25)}}>
//           Upload Vehicle NOC certificate in case of owner changed
//         </Text>

//         <View
//           style={{
//             width: '100%',
//             marginTop: normalize(20),
//             flexDirection: 'row',
//           }}>
//           <View style={{width: '55%'}}>
//             <TouchableOpacity
//               style={styles.UpCon}
//               onPress={() => {
//                 onUploadPress(4);
//               }}>
//               <Image source={ICONS.Share} style={styles.uploadbtn} />
//               <Text style={styles.txtRB}>Upload Document</Text>
//             </TouchableOpacity>
//           </View>

//           <View style={styles.rightCon}>
//             <FlatList
//               data={noc}
//               numColumns={2}
//               renderItem={({item, index}) => {
//                 return (
//                   <View style={styles.pdfCon}>
//                     <View>
//                       <Image style={styles.backImg} source={ICONS.Pdf} />
//                       <TouchableOpacity
//                         style={styles.MinusBtn}
//                         onPress={() => removeNOC(index)}>
//                         <Image style={styles.min} source={ICONS.Minus} />
//                       </TouchableOpacity>
//                     </View>
//                   </View>
//                 );
//               }}
//             />
//           </View>
//         </View>

//         <View style={{height: normalize(120)}} />
//       </ScrollView>

//       <Button
//         onPress={() => onUpDoc()}
//         title="Update"
//         style={{
//           color: COLORS.white,
//         }}
//         style1={{
//           position: 'absolute',
//           bottom: normalize(30),
//           marginVertical: normalize(0),
//         }}
//       />
//     </SafeAreaView>
//   );
// };

// export default UploadDocument;

// const styles = StyleSheet.create({
//   main: {
//     flex: 1,
//     backgroundColor: COLORS.white,
//     paddingHorizontal: normalize(18),
//   },
//   txtRB: {
//     fontFamily: FONTS.Regular,
//     fontSize: normalize(11),
//     color: COLORS.black,
//   },
//   uploadbtn: {
//     height: normalize(18),
//     width: normalize(18),
//     resizeMode: 'contain',
//     tintColor: COLORS.black,
//     marginRight: normalize(5),
//   },
//   UpCon: {
//     padding: normalize(8),
//     borderWidth: normalize(1),
//     borderColor: '#707070',
//     backgroundColor: '#E8E4E4',
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   min: {
//     height: normalize(15),
//     width: normalize(15),
//     top: normalize(-5),
//     left: normalize(-5),
//   },
//   backImg: {height: normalize(40), width: normalize(30), resizeMode: 'contain'},
//   pdfCon: {
//     height: normalize(60),
//     width: normalize(60),
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   MinusBtn: {
//     position: 'absolute',
//     top: normalize(-5),
//     left: normalize(-5),
//   },
//   rightCon: {
//     width: '45%',
//     alignItems: 'flex-end',
//     marginTop: normalize(-10),
//   },
// });

import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useCallback} from 'react';
import {COLORS, FONTS, ICONS, IMAGES} from '../../themes/Themes';
import normalize from '../../utils/helpers/normalize';
import {navigate} from '../../utils/helpers/RootNaivgation';
import {useDispatch, useSelector} from 'react-redux';
import {useFocusEffect} from '@react-navigation/native';
import IsInternetConnected from '../../utils/helpers/IsInternetConnected';
import {checkDocumentRequest} from '../../redux/reducer/AuthReducer';
import Toast from '../../utils/helpers/Toast';
import Header from '../../components/Header';
import { SafeAreaView } from 'react-native-safe-area-context';

const UploadDocument = () => {
  const dispatch = useDispatch();
  const {checkDocumentRes, loading} = useSelector(e => e.AuthReducer);
  const List = [
    // {
    //   name: 'Profile Photo',
    //   nav: 'ProfilePhoto',
    //   status: checkDocumentRes?.is_picture_uploaded,
    // },
    {
      name: 'Driving license',
      nav: 'DrivingLicense',
      status: checkDocumentRes?.is_licence_submitted,
      apvstatus: checkDocumentRes?.is_licence_approved,
      rejstatus: checkDocumentRes?.is_licence_rejected,
    },
    {
      name: 'Aadhar  Card',
      nav: 'AadharCard',
      status: checkDocumentRes?.is_aadhar_submitted,
      apvstatus: checkDocumentRes?.is_aadhar_approved,
      rejstatus: checkDocumentRes?.is_aadhar_rejected,
    },
    {
      name: 'PAN Card',
      nav: 'PanCard',
      status: checkDocumentRes?.is_pan_submitted,
      apvstatus: checkDocumentRes?.is_pan_approved,
      rejstatus: checkDocumentRes?.is_pan_rejected,
    },
    {
      name: 'Registration Certificate(RC)',
      nav: 'RcDoc',
      status: checkDocumentRes?.is_rc_submitted,
      apvstatus: checkDocumentRes?.is_rc_approved,
      rejstatus: checkDocumentRes?.is_rc_rejected,
    },
    {
      name: 'NOC (If Driver not Own the Car)',
      nav: 'Noc',
      status: checkDocumentRes?.is_noc_submitted,
      apvstatus: checkDocumentRes?.is_noc_approved,
      rejstatus: checkDocumentRes?.is_noc_rejected,
    },
  ];

  useFocusEffect(
    useCallback(() => {
      IsInternetConnected()
        .then(() => {
          dispatch(checkDocumentRequest());
        })
        .catch(() => {
          Toast('Network connection problem');
        });
    }, []),
  );
  return (
    <SafeAreaView style={styles.mainCon}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={{
            marginHorizontal: normalize(14),
            marginBottom: normalize(10),
          }}>
          <Header title={'Manage Document'} />
        </View>
        <Image
          source={IMAGES.DocTop}
          style={{height: normalize(150), width: '100%'}}
        />
        {/* <Text style={styles.name}>Manage Document</Text> */}
        {/* <Text style={styles.subTxt}>
          Here's what you need to do to set up your account.
        </Text> */}

        <View>
          {List.map((item, index, arr) => {
            return (
              <TouchableOpacity
                key={index}
                onPress={() => {
                  // item?.apvstatus == false && item?.status == false
                  // ?
                  navigate(item?.nav, {
                    apvstatus: item?.apvstatus,
                    status: item?.status,
                    rejstatus:item?.rejstatus
                  });
                  // : console.log('123');
                }}
                style={{
                  ...styles.listCon,
                }}>
                <View style={styles.faj}>
                  <Image
                    source={
                      item.status == false &&
                      item?.apvstatus == false &&
                      item.rejstatus == false
                        ? ICONS.Uncheck
                        : item.status == true &&
                          item?.apvstatus == false &&
                          item.rejstatus == true
                        ? ICONS.CrossCheck
                        : ICONS.RightCheck
                    }
                    style={styles.check}
                  />
                  <View>
                    <Text style={styles.txtRB12}>{item?.name}</Text>
                    {item.status == true &&
                    item?.apvstatus == false &&
                    item.rejstatus == true ? (
                      <Text style={{...styles.greentxt, color: COLORS.red}}>
                        Rejected
                      </Text>
                    ) : item?.apvstatus == true &&
                      item?.status == true &&
                      item.rejstatus == false ? (
                      <Text style={styles.greentxt}>Approved</Text>
                    ) : item.status == false &&
                      item?.apvstatus == false &&
                      item.rejstatus == false ? null : (
                      <Text style={styles.greentxt}>
                        Submited
                        <Text style={{color: COLORS.black}}>
                          {' '}
                          ||{' '}
                          <Text style={{color: COLORS.orange}}>
                            Waiting for Verification
                          </Text>
                        </Text>
                      </Text>
                    )}
                  </View>
                </View>
                <Image style={styles.arr} source={ICONS.BackIcon} />
              </TouchableOpacity>
            );
          })}
        </View>
        <View style={{height: normalize(70)}} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default UploadDocument;

const styles = StyleSheet.create({
  mainCon: {
    flex: 1,
    backgroundColor: COLORS.white,
    // paddingTop: normalize(30),
  },
  name: {
    fontFamily: FONTS.Bold,
    fontSize: normalize(24),
    color: COLORS.black,
    marginTop: normalize(-25),
    marginLeft: normalize(14),
  },
  subTxt: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(12),
    color: COLORS.black,
    marginHorizontal: normalize(14),
    lineHeight: normalize(14),
  },
  greentxt: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(10),
    color: COLORS.yellow,
    lineHeight: normalize(12),
  },
  arr: {
    height: normalize(10),
    width: normalize(6),
    resizeMode: 'contain',
    transform: [{rotate: '180deg'}],
    marginLeft: normalize(8),
    tintColor: COLORS.black,
  },
  txtRB12: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(14),
    color: '#262628',
  },
  listCon: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: normalize(55),
    backgroundColor: COLORS.white,
    marginHorizontal: normalize(14),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginTop: normalize(20),
    borderRadius: normalize(8),
    paddingHorizontal: normalize(12),
  },
  faj: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  check: {
    height: normalize(25),
    width: normalize(25),
    resizeMode: 'contain',
    marginRight: normalize(10),
  },
});
