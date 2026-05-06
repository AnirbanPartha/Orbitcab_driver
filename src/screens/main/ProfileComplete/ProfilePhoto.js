import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useMemo, useState} from 'react';
import Button from '../../../components/Button';
import normalize from '../../../utils/helpers/normalize';
import {COLORS, FONTS, ICONS, IMAGES} from '../../../themes/Themes';
import Header from '../../../components/Header';
import {updateProfileRequest} from '../../../redux/reducer/ProfileReducer';
import {useDispatch, useSelector} from 'react-redux';
import IsInternetConnected from '../../../utils/helpers/IsInternetConnected';
import Toast from '../../../utils/helpers/Toast';
import Loader from '../../../utils/helpers/Loader';
import ImagePicker from 'react-native-image-crop-picker';
import { SafeAreaView } from 'react-native-safe-area-context';

const ProfilePhoto = () => {
  const dispatch = useDispatch();
  const {getUserDetailRes, isProLoading} = useSelector(e => e.ProfileReducer);
  const {checkDocumentRes, loading} = useSelector(e => e.AuthReducer);
  const [imgObj, setImgObj] = useState(null);

  function onPressCamera() {
    ImagePicker.openCamera({
      width: normalize(500),
      height: normalize(500),
      cropping: true,
      useFrontCamera: true,
    }).then(image => {
      let imageObj = {};
      console.log(image);
      imageObj.name = image.filename
        ? image.filename
        : image.path.replace(/^.*[\\\/]/, '');

      imageObj.type = image.mime;
      imageObj.uri = image.path;
      console.log(imageObj);
      setImgObj(imageObj);
    });
  }

  const onUpload = () => {
    if (imgObj == null) {
      Toast('Please Upload Your Profile Photo');
    } else if (checkDocumentRes?.profile_picture == imgObj?.uri) {
      Toast('Upload a New Photo to Update Old One');
    } else {
      let formData = new FormData();

      // imgObj != null &&
      // getUserDetailRes?.profile_picture !== imgObj?.uri &&
      formData.append('image', imgObj);

      IsInternetConnected()
        .then(() => {
          dispatch(updateProfileRequest(formData));
        })
        .catch(() => {
          Toast('Network connection issue');
        });
    }
  };

  // console.log('73', loading, isProLoading);
  useMemo(() => {
    setImgObj(
      !checkDocumentRes?.profile_picture
        ? null
        : {
            uri: checkDocumentRes?.profile_picture,
          },
    );
  }, [checkDocumentRes]);

  // console.log('83', imgObj);
  // console.log('83', checkDocumentRes?.profile_picture);

  return (
    <SafeAreaView style={styles.mainCon}>
      <Loader visible={loading || isProLoading} />
      <View style={{width: '100%', paddingHorizontal: normalize(16)}}>
        <Header title={'Profile Photo'} />
      </View>

      <TouchableOpacity style={styles.imgCon} onPress={() => onPressCamera()}>
        {imgObj == null ? (
          <>
            <Image source={ICONS.Pf} style={styles.pfCon} />
            <Text style={styles.txtM20}>Open Camera</Text>
          </>
        ) : (
          <>
            <Image source={{uri: imgObj?.uri}} style={styles.img} />
          </>
        )}
      </TouchableOpacity>

      <View style={styles.btnCon}>
        <Button
          onPress={() => onUpload()}
          title="Upload"
          style={styles.btntxt}
          style1={{marginVertical: normalize(20), width: '80%'}}
        />
      </View>
    </SafeAreaView>
  );
};

export default ProfilePhoto;

const styles = StyleSheet.create({
  mainCon: {
    flex: 1,
    backgroundColor: '#ffffff80',
    alignItems: 'center',
  },
  name: {
    fontFamily: FONTS.Bold,
    fontSize: normalize(20),
    color: COLORS.black,
    marginTop: normalize(5),
  },
  btntxt: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(14),
    color: COLORS.white,
  },
  imgCon: {
    backgroundColor: '#E1E1E1',
    height: Dimensions.get('window').width * 0.9,
    width: Dimensions.get('window').width * 0.9,
    borderRadius: normalize(10),
    overflow: 'hidden',
    marginTop: normalize(40),
    justifyContent: 'center',
    alignItems: 'center',
  },
  txtM20: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(20),
    color: '#434343',
    marginTop: normalize(20),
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
  pfCon: {
    height: normalize(160),
    width: normalize(160),
    resizeMode: 'contain',
  },
  img: {
    height: Dimensions.get('window').width * 0.9,
    width: Dimensions.get('window').width * 0.9,
  },
});
