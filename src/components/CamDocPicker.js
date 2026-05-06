import React, {memo, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
  Alert,
  PermissionsAndroid,
} from 'react-native';
import Modal from 'react-native-modal';
import PropTypes from 'prop-types';
import {ICONS, COLORS, FONTS} from '../themes/Themes';
import normalize from '../utils/helpers/normalize';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import {pick, types} from '@react-native-documents/picker';
import ImagePicker from 'react-native-image-crop-picker';
import Toast from '../utils/helpers/Toast';

const CamDocPicker = props => {
  async function onPressGallery() {
    if (props.onPressGallery) {
      // try {
      //   const doc = await DocumentPicker.pick({
      //     allowMultiSelection: false,
      //     // type: [DocumentPicker.types.pdf],
      //     type: [DocumentPicker.types.pdf, DocumentPicker.types.images],
      //   });
      //   props.onPressGallery(doc);
      //   props.onBackdropPress();
      //   console.log('32', doc);
      // } catch (error) {
      //   if (DocumentPicker.isCancel(error)) {
      //     console.log(err);
      //   } else {
      //     console.log(error);
      //   }
      // }

      pick({
        allowMultiSelection: false,
        type: [types.pdf, types.images],
      })
        .then(res => {
          const allFilesArePdfOrDocx = res.every(file => file.hasRequestedType);
          if (!allFilesArePdfOrDocx) {
            Toast('You selected a file that is not a pdf or image');
          }

          props.onPressGallery(res[0]);
          props.onBackdropPress();
          console.log('95', res);
        })
        .catch(error => {
          console.error('File pick error:', error);
        });
    }
  }

  async function onGallery() {
    if (props.onPressGallery) {
      console.log('42');
      // try {
      //   const doc = await DocumentPicker.pick({
      //     allowMultiSelection: false,
      //     type: [DocumentPicker.types.pdf],
      //     type: [DocumentPicker.types.pdf, DocumentPicker.types.images],
      //   });
      //   props.onPressGallery(doc);
      //   props.onBackdropPress();
      //   console.log('32', doc);
      // } catch (error) {
      //   if (DocumentPicker.isCancel(error)) {
      //     console.log(err);
      //   } else {
      //     console.log(error);
      //   }
      // }

      pick({
        allowMultiSelection: false,
        type: [types.pdf],
      })
        .then(res => {
          const allFilesArePdfOrDocx = res.every(file => file.hasRequestedType);
          if (!allFilesArePdfOrDocx) {
            Toast('You selected a file that is not a pdf or image');
          }
          props.onPressGallery(res[0]);
          props.onBackdropPress();
          console.log('95', res);
        })
        .catch(error => {
          console.error('File pick error:', error);
        });
    }
  }

  // function to open camera
  function onPressCamera() {
    if (props.onPressCamera) {
      launchCamera({
        quality: 1,
        maxWidth: normalize(300),
        maxHeight: normalize(300),
      })
        .then(response => {
          console.log('68', response);
          let imageObj = {};
          imageObj.name = response.assets[0].fileName
            ? response.assets[0].fileName
            : response.assets[0].uri.replace(/^.*[\\\/]/, '');

          imageObj.type = response.assets[0].type;
          imageObj.uri = response.assets[0].uri;
          console.log(imageObj);
          props.onPressCamera(imageObj);
          props.onBackdropPress();
        })
        .catch(err => console.log(err));
    }
  }
  // function to open camera
  function onOpenCamera() {
    if (props.onPressCamera) {
      ImagePicker.openCamera({
        width: normalize(300),
        height: normalize(180),
        cropping: true,
      }).then(image => {
        let imageObj = {};
        console.log(image);
        imageObj.name = image.filename
          ? image.filename
          : image.path.replace(/^.*[\\\/]/, '');

        imageObj.type = image.mime;
        imageObj.uri = image.path;
        console.log(imageObj);
        props.onPressCamera(imageObj);
        props.onBackdropPress();
        // props.onPressCamera(image);
        // props.onBackdropPress();
      });
    }
  }

  // useEffect(() => {
  //   requestStoragePermission();
  // }, []);

  return (
    <Modal
      isVisible={props.visible}
      animationIn={'slideInUp'}
      animationOut={'slideOutDown'}
      animationInTiming={800}
      animationOutTiming={800}
      backdropTransitionOutTiming={0}
      onBackdropPress={props.onBackdropPress}
      onBackButtonPress={props.onBackdropPress}
      style={{margin: 0}}>
      <View style={styles.conntainer}>
        {/* <TouchableOpacity
          activeOpacity={1}
          style={styles.crossButton}
          onPress={props.onBackdropPress}>
          <Image
            source={ICONS.remove}
            resizeMode="contain"
            style={{height: normalize(18), width: normalize(18)}}
          />
        </TouchableOpacity> */}
        {props.camVisibale !== false && (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={
              () => onOpenCamera()
              // onPressCamera()
            }
            style={styles.button}>
            {/* <Image
            source={ICONS.camera}
            resizeMode="contain"
            style={styles.icon}
          /> */}
            <Text style={styles.buttonText}>Camera</Text>
          </TouchableOpacity>
        )}
        {props.galVisibale !== false && (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() =>
              props.camVisibale == false ? onGallery() : onPressGallery()
            }
            style={styles.button}>
            {/* <Image
            source={ICONS.gallery}
            resizeMode="contain"
            style={styles.icon}
          /> */}
            <Text style={styles.buttonText}>Gallery</Text>
          </TouchableOpacity>
        )}
      </View>
    </Modal>
  );
};

CamDocPicker.propTypes = {
  visible: PropTypes.bool,
  onBackdropPress: PropTypes.func,
  onPressCamera: PropTypes.func,
  onPressGallery: PropTypes.func,
};

CamDocPicker.defaultProps = {
  visible: false,
  onBackdropPress: () => {},
  onPressCamera: () => {},
  onPressGallery: () => {},
};
export default memo(CamDocPicker);

const styles = StyleSheet.create({
  conntainer: {
    height: normalize(160),
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: COLORS.white,
    paddingVertical: normalize(20),
    borderTopLeftRadius: normalize(15),
    borderTopRightRadius: normalize(15),
  },
  button: {
    flexDirection: 'row',
    width: '80%',
    height: normalize(42),
    borderRadius: normalize(6),
    backgroundColor: COLORS.red,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: normalize(15),
  },
  icon: {
    height: normalize(18),
    width: normalize(18),
    tintColor: COLORS.white,
    marginRight: normalize(10),
  },
  buttonText: {
    color: COLORS.white,
    fontSize: normalize(13),
    fontFamily: FONTS.Poppins_SemiBold,
  },
  crossButton: {
    position: 'absolute',
    right: normalize(15),
    top: -normalize(12),
    height: normalize(30),
    width: normalize(30),
    backgroundColor: COLORS.white,
    zIndex: 10,
    borderRadius: normalize(15),
    alignItems: 'center',
    justifyContent: 'center',
  },
});
