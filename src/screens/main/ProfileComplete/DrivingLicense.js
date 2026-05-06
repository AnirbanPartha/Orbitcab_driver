import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useMemo, useState} from 'react';
import {COLORS, FONTS, ICONS} from '../../../themes/Themes';
import Button from '../../../components/Button';
import normalize from '../../../utils/helpers/normalize';
import Header from '../../../components/Header';
import CamDocPicker from '../../../components/CamDocPicker';
import {useDispatch, useSelector} from 'react-redux';
import {uploadDocRequest} from '../../../redux/reducer/ProfileReducer';
import Toast from '../../../utils/helpers/Toast';
import IsInternetConnected from '../../../utils/helpers/IsInternetConnected';
import Loader from '../../../utils/helpers/Loader';
import { SafeAreaView } from 'react-native-safe-area-context';

const DrivingLicense = ({route}) => {
  // console.log('22',route?.params)
  const dispatch = useDispatch();
  const {checkDocumentRes, loading} = useSelector(e => e.AuthReducer);
  const {isProLoading} = useSelector(e => e.ProfileReducer);
  const [cam, setCam] = useState(false);
  const [type, setType] = useState(0);
  const [docOne, setDocOne] = useState(null);
  const [docTwo, setDocTwo] = useState(null);

  const onUpload = () => {
    if (docOne == null) {
      Toast('Please Upload Front side');
    } else if (checkDocumentRes?.licence_documents[0]?.uri == docOne?.uri) {
      Toast('Upload a new Front side document to replace the previous document');
    } else if (docTwo == null) {
      Toast('Please Upload Back side');
    } else if (checkDocumentRes?.licence_documents[1]?.uri == docTwo?.uri) {
      Toast('Upload a new Back side document to replace the previous document');
    } else {
      let formData = new FormData();

      formData.append('licence_document_front', docOne);
      formData.append('licence_document_back', docTwo);

      IsInternetConnected()
        .then(() => {
          dispatch(uploadDocRequest(formData));
        })
        .catch(() => {
          Toast('Network connection issue');
        });
    }
  };

  useMemo(() => {
    setDocOne(checkDocumentRes?.licence_documents?.[0]);
    setDocTwo(checkDocumentRes?.licence_documents?.[1]);
  }, [checkDocumentRes]);

  console.log('docOne', docOne, docTwo);
  return (
    <SafeAreaView style={styles.mainCon}>
      <Loader visible={isProLoading} />

      <View style={{width: '100%', paddingHorizontal: normalize(16)}}>
        <Header title={'Driving Licence'} />
      </View>

      <TouchableOpacity
        disabled={route?.params?.apvstatus == true}
        style={styles.imgCon}
        onPress={() => {
          setType(0);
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
        disabled={route?.params?.apvstatus == true}
        style={styles.imgCon}
        onPress={() => {
          setType(1);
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

      {route?.params?.apvstatus == false && (
        <View style={styles.btnCon}>
          <Button
            onPress={() => onUpload()}
            title="Upload"
            style={styles.btntxt}
            style1={{marginVertical: normalize(20), width: '80%'}}
          />
        </View>
      )}

      <CamDocPicker
        visible={cam}
        onBackdropPress={() => setCam(false)}
        onPressCamera={val => {
          type == 0 ? setDocOne(val) : setDocTwo(val);
        }}
        onPressGallery={val => {
          type == 0 ? setDocOne(val) : setDocTwo(val);
        }}
      />
    </SafeAreaView>
  );
};

export default DrivingLicense;

const styles = StyleSheet.create({
  mainCon: {
    flex: 1,
    backgroundColor: '#ffffff80',
    alignItems: 'center',
  },
  btntxt: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(14),
    color: COLORS.white,
  },
  name: {
    fontFamily: FONTS.Bold,
    fontSize: normalize(20),
    color: COLORS.black,
    marginTop: normalize(5),
  },
  txtRB12: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(15),
    color: '#262628',
  },
  imgCon: {
    height: normalize(140),
    width: '90%',
    backgroundColor: '#E1E1E1',
    borderRadius: normalize(14),
    marginTop: normalize(22),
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
  img: {
    height: normalize(140),
    width: '100%',
  },
  pdf: {
    height: normalize(80),
    width: normalize(80),
    resizeMode: 'contain',
  },
  btnCon: {
    width: '100%',
    position: 'absolute',
    bottom: normalize(0),
    backgroundColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -3,
    },
    shadowOpacity: 0.37,
    shadowRadius: 7.49,
    elevation: 12,
    borderTopRightRadius: normalize(14),
    borderTopLeftRadius: normalize(14),
  },
});
