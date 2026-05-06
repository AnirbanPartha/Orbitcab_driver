import React, {memo} from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {COLORS, FONTS, ICONS} from '../themes/Themes';
import PropTypes from 'prop-types';
import normalize from '../utils/helpers/normalize';

const Button = props => {
  function onPress() {
    if (props.onPress) {
      props.onPress();
    }
  }

  return (
    <TouchableOpacity
      disable={props.disable}
      style={[
        {
          height: normalize(40),
          width: '100%',
          borderRadius: normalize(8),
          backgroundColor: COLORS.yellow,
          justifyContent: 'center',
          alignItems: 'center',
          alignSelf: 'center',
          marginVertical: normalize(60),
          // marginHorizontal: props.marginHorizontal,
          paddingHorizontal: props.paddingHorizontal,
        },
        props.style1,
      ]}
      onPress={() => {
        onPress();
      }}>
      <Text
        style={[
          {
            fontFamily: FONTS.Regular,
            fontSize: normalize(12),
            color: '#262628',
          },
          props.style,
        ]}>
        {props.title}
      </Text>
    </TouchableOpacity>
  );
};

export default Button;

const styles = StyleSheet.create({});
