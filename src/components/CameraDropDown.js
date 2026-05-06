import React, {memo} from 'react';
import {View, Text, TouchableOpacity, Image, StyleSheet} from 'react-native';
import Modal from 'react-native-modal';
import PropTypes from 'prop-types';
import {ICONS, COLORS, FONTS} from '../themes/Themes';
import normalize from '../utils/helpers/normalize';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import ImagePicker from 'react-native-image-crop-picker';

const CameraDropDown = props => {
  // function onPressGallery() {
  //   if (props.onPressGallery) {
  //     launchImageLibrary({
  //       quality: 1,
  //       maxWidth: normalize(500),
  //       maxHeight: normalize(500),
  //     })
  //       .then(response => {
  //         console.log(response);
  //         let imageObj = {};
  //         imageObj.name = response.assets[0].fileName
  //           ? response.assets[0].fileName
  //           : response.assets[0].uri.replace(/^.*[\\\/]/, '');

  //         imageObj.type = response.assets[0].type;
  //         imageObj.uri = response.assets[0].uri;
  //         console.log(imageObj, response);

  //         props.onPressGallery(imageObj);
  //         props.onBackdropPress();
  //       })
  //       .catch(err => console.log(err));
  //   }
  // }

  function onPressGallery() {
    if (props.onPressGallery) {
      ImagePicker.openPicker({
        width: 500,
        height: 500,
        cropping: true,
      }).then(image => {
        console.log(image);
        let imageObj = {};
        console.log(image);
        imageObj.name = image.filename
          ? image.filename
          : image.path.replace(/^.*[\\\/]/, '');

        imageObj.type = image.mime;
        imageObj.uri = image.path;
        console.log(imageObj);
        props.onPressGallery(imageObj);
        props.onBackdropPress();
      });
    }
  }

  // function to open camera
  // function onPressCamera() {
  //   if (props.onPressCamera) {
  //     launchCamera({
  //       quality: 1,
  //       maxWidth: normalize(500),
  //       maxHeight: normalize(500),
  //     })
  //       .then(response => {
  //         console.log(response);
  //         let imageObj = {};
  //         imageObj.name = response.assets[0].fileName
  //           ? response.assets[0].fileName
  //           : response.assets[0].uri.replace(/^.*[\\\/]/, '');

  //         imageObj.type = response.assets[0].type;
  //         imageObj.uri = response.assets[0].uri;
  //         console.log(imageObj);
  //         props.onPressCamera(imageObj);
  //         props.onBackdropPress();
  //       })
  //       .catch(err => console.log(err));
  //   }
  // }

  function onPressCamera() {
    if (props.onPressCamera) {
      ImagePicker.openCamera({
        width: normalize(500),
        height: normalize(500),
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
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => onPressCamera()}
          style={styles.button}>
          {/* <Image
            source={ICONS.camera}
            resizeMode="contain"
            style={styles.icon}
          /> */}
          <Text style={styles.buttonText}>Camera</Text>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => onPressGallery()}
          style={styles.button}>
          {/* <Image
            source={ICONS.gallery}
            resizeMode="contain"
            style={styles.icon}
          /> */}
          <Text style={styles.buttonText}>Gallery</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

CameraDropDown.propTypes = {
  visible: PropTypes.bool,
  onBackdropPress: PropTypes.func,
  onPressCamera: PropTypes.func,
  onPressGallery: PropTypes.func,
};

CameraDropDown.defaultProps = {
  visible: false,
  onBackdropPress: () => {},
  onPressCamera: () => {},
  onPressGallery: () => {},
};
export default memo(CameraDropDown);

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
