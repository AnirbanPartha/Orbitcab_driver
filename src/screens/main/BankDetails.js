import {
  Alert,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useEffect, useMemo, useState} from 'react';
import Header from '../../components/Header';
import TextInputItem from '../../components/TextInputItem';
import {COLORS, FONTS} from '../../themes/Themes';
import normalize from '../../utils/helpers/normalize';
import Button from '../../components/Button';
import {
  getBankDetailsRequest,
  updateBankDetailsRequest,
} from '../../redux/reducer/ProfileReducer';
import IsInternetConnected from '../../utils/helpers/IsInternetConnected';
import {useDispatch, useSelector} from 'react-redux';
import Toast from '../../utils/helpers/Toast';
import Loader from '../../utils/helpers/Loader';
import { SafeAreaView } from 'react-native-safe-area-context';

const BankDetails = () => {
  const dispatch = useDispatch();
  const {getBankDetailsRes, isProLoading} = useSelector(e => e.ProfileReducer);
  const [name, setName] = useState('');
  const [acc, setAcc] = useState('');
  const [ifsc, setIfsc] = useState('');
  const [branch, setBranch] = useState('');

  const onBankUpdate = () => {
    if (name.trim('') == '') {
      Toast('Please Enter Bank Name');
    } else if (acc.trim('') == '') {
      Toast('Please Enter Account Number');
    } else if (ifsc.trim('') == '') {
      Toast('Please Enter IFSC Code');
    } else if (branch.trim('') == '') {
      Toast('Please Enter Branch Name');
    } else {
      IsInternetConnected()
        .then(() => {
          dispatch(
            updateBankDetailsRequest({
              ifsc_code: ifsc,
              bank_name: name,
              branch_name: branch,
              account_no: acc,
            }),
          );
        })
        .catch(() => {
          Toast('Network connection issue');
        });
    }
  };

  useEffect(() => {
    dispatch(getBankDetailsRequest());
  }, []);

  useMemo(() => {
    setName(getBankDetailsRes?.bank_name ? getBankDetailsRes?.bank_name : '');
    setAcc(getBankDetailsRes?.account_no ? getBankDetailsRes?.account_no : '');
    setIfsc(getBankDetailsRes?.ifsc_code ? getBankDetailsRes?.ifsc_code : '');
    setBranch(
      getBankDetailsRes?.branch_name ? getBankDetailsRes?.branch_name : '',
    );
  }, [getBankDetailsRes]);

  return (
    <SafeAreaView style={styles.main}>
      <Loader visible={isProLoading} />
      <Header title={'Bank Details'} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <KeyboardAvoidingView>
          <TextInputItem disable={true}
            marginTop={normalize(10)}
            title={'Enter your Bank'}
            placeholder={'Bank name'}
            placeholderTextColor={COLORS.inactiveTab}
            borderRadius={normalize(8)}
            borderColor={COLORS.inactive}
            textColor={COLORS.black}
            fontFamily={FONTS.Regular}
            fontSize={normalize(12)}
            value={name}
            onChangeText={e => setName(e)}
          />
          <TextInputItem disable={true}
            title={'Account no.'}
            placeholder={'00000000000'}
            placeholderTextColor={COLORS.inactiveTab}
            borderRadius={normalize(8)}
            borderColor={COLORS.inactive}
            textColor={COLORS.black}
            fontFamily={FONTS.Regular}
            fontSize={normalize(12)}
            value={acc}
            onChangeText={e => {
              const validated = e.match(/^(\d*\.{0,1}\d{0,0}$)/);
              if (validated) {
                setAcc(e);
              }
            }}
            keyboardType="numeric"
          />
          <TextInputItem disable={true}
            title={'IFSC Code'}
            placeholder={'000000000'}
            placeholderTextColor={COLORS.inactiveTab}
            borderRadius={normalize(8)}
            borderColor={COLORS.inactive}
            textColor={COLORS.black}
            fontFamily={FONTS.Regular}
            fontSize={normalize(12)}
            value={ifsc}
            onChangeText={e => setIfsc(e)}
          />

          <TextInputItem disable={true}
            title={'Branch Name'}
            placeholder={'Branch Name'}
            placeholderTextColor={COLORS.inactiveTab}
            borderRadius={normalize(8)}
            borderColor={COLORS.inactive}
            textColor={COLORS.black}
            fontFamily={FONTS.Regular}
            fontSize={normalize(12)}
            value={branch}
            onChangeText={e => setBranch(e)}
          />

          <Button
            title={'Update'}
            style={{color: COLORS.white}}
            onPress={() => onBankUpdate()}
          />
        </KeyboardAvoidingView>
      </ScrollView>
    </SafeAreaView>
  );
};

export default BankDetails;

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: normalize(18),
  },
});
