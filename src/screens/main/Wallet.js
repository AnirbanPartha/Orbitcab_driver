import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import {COLORS, FONTS, ICONS} from '../../themes/Themes';
import normalize from '../../utils/helpers/normalize';
import {useDispatch, useSelector} from 'react-redux';
import {
  getAllTransactionListRequest,
  getTransactionListRequest,
  submitWithdrawRequest,
} from '../../redux/reducer/BookingReducer';
import Toast from '../../utils/helpers/Toast';
import {getUserDetailRequest} from '../../redux/reducer/ProfileReducer';
import {useFocusEffect} from '@react-navigation/native';
import IsInternetConnected from '../../utils/helpers/IsInternetConnected';
import moment from 'moment';
import Modal from 'react-native-modal';
import { SafeAreaView } from 'react-native-safe-area-context';
var status = '';

const Wallet = () => {
  const dispatch = useDispatch();
  const [amount, setAmount] = useState('');
  const [type, setType] = useState(0);
  const [page, setPage] = useState(1);
  const [visible, setVisible] = useState(false);
  const BookingReducer = useSelector(state => state.BookingReducer);
  const {getUserDetailRes, getCancleReasonRes, isProLoading} = useSelector(
    e => e.ProfileReducer,
  );
  const {
    bookingLoading,
    getTransactionListRes,
    paginationLoader,
    getAllTransactionListRes,
  } = useSelector(e => e.BookingReducer);
  const data = [
    {
      name: 'Avirup roy',
      date: '12th Nov,2023',
      amount: '200',
      type: 'w',
      ID: '5326327362',
    },
    {
      name: 'Me',
      date: '12th Nov,2023',
      amount: '100',
      type: 'c',
      ID: '5326327362',
    },
    {
      name: 'Avirup roy',
      date: '12th Nov,2023',
      amount: '200',
      type: 'w',
      ID: '5326327362',
    },
  ];

  const onWithdrawPress = () => {
    if (amount.trim('') == '') {
      Toast('Please Enter a valid Amount');
    } else if (Number(amount) < 1500) {
      Toast(`Withdraw Amount Should be Grater than 1500`);
    } else if (Number(getUserDetailRes?.wallet_total_balance) < 1500) {
      Toast(`You Don't have Enough Balance`);
    } else {
      dispatch(
        submitWithdrawRequest({
          amount: amount,
        }),
      );
      setAmount('');
    }
  };

  const onTabPress = type => {
    IsInternetConnected()
      .then(() => {
        dispatch(
          getTransactionListRequest({
            type: type,
            page_no: 1,
            limit: 10,
          }),
        );
      })
      .catch(() => {
        Toast('Network connection problem');
      });
  };

  if (status == '' || BookingReducer.status != status) {
    switch (BookingReducer.status) {
      case 'Booking/submitWithdrawRequest':
        status = BookingReducer.status;
        break;
      case 'Booking/submitWithdrawSuccess':
        status = BookingReducer.status;
        dispatch(getUserDetailRequest());
        dispatch(getTransactionListRequest());
        break;
      case 'Booking/submitWithdrawFailure':
        status = BookingReducer.status;
        break;
    }
  }

  // useEffect(() => {
  //   dispatch(getTransactionListRequest());
  // }, []);

  useFocusEffect(
    useCallback(() => {
      IsInternetConnected()
        .then(() => {
          dispatch(getUserDetailRequest());
          dispatch(getAllTransactionListRequest());
          dispatch(
            getTransactionListRequest({
              type: 'cash',
              page_no: 1,
              limit: 10,
            }),
          );
        })
        .catch(() => {
          Toast('Network connection problem');
        });
    }, []),
  );

  return (
    <SafeAreaView style={{flex: 1}}>
      <FlatList
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            <View style={styles.topCon}>
              <Text style={{...styles.txtMB, marginTop: normalize(35)}}>
                Wallet
              </Text>

              <View style={{...styles.fa}}>
                <Image
                  source={ICONS.DarkWallet}
                  style={{
                    height: normalize(60),
                    width: normalize(60),
                    resizeMode: 'contain',
                  }}
                />
                <Text style={{...styles.txtMB, fontSize: normalize(20)}}>
                  ₹ {Number(getUserDetailRes?.wallet_total_balance)?.toFixed(2)}
                </Text>
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: '100%',
                  paddingHorizontal: normalize(10),
                }}>
                <TouchableOpacity
                  onPress={() => {
                    onTabPress('online');
                    setType(0);
                    setVisible(true);
                  }}
                  style={{
                    borderWidth: normalize(1),
                    borderColor: type == 0 ? COLORS.white : COLORS.black,
                    width: '48%',
                    height: normalize(60),
                    backgroundColor: type == 0 ? COLORS.white : null,
                    borderRadius: normalize(5),
                  }}>
                  <Text style={{...styles.txtMB}}>Online</Text>
                  <Text style={{...styles.txtMB, fontSize: normalize(18)}}>
                    ₹{' '}
                    {Number(getUserDetailRes?.wallet_total_online)?.toFixed(2)}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    onTabPress('cash');
                    setType(1);
                    setVisible(true);
                  }}
                  style={{
                    borderWidth: normalize(1),
                    borderColor: type == 1 ? COLORS.white : COLORS.black,
                    width: '48%',
                    height: normalize(60),
                    backgroundColor: type == 1 ? COLORS.white : null,
                    borderRadius: normalize(5),
                  }}>
                  <Text style={{...styles.txtMB}}>Cash</Text>
                  <Text style={{...styles.txtMB, fontSize: normalize(18)}}>
                    ₹ {Number(getUserDetailRes?.wallet_total_case)?.toFixed(2)}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={{marginHorizontal: normalize(18)}}>
              <View style={styles.recCon}>
                <TextInput
                  editable={
                    getUserDetailRes?.wallet_total_balance == 0 ? false : true
                  }
                  style={styles.input}
                  placeholder="Enter Amount"
                  placeholderTextColor={COLORS.black}
                  keyboardType="numeric"
                  value={String(amount)}
                  onChangeText={e => setAmount(e)}
                />
                <TouchableOpacity
                  onPress={() => {
                    // if (Number(amount) < 1500) {
                    //   Toast(`Withdraw Amount Should be Grater than 1500`);
                    // } else if (
                    //   Number(getUserDetailRes?.wallet_total_balance) < 1500
                    // ) {
                    //   Toast(`You Don't have Enough Balance`);
                    // } else {
                    onWithdrawPress();
                    // }
                  }}
                  style={styles.btn}
                  disabled={getUserDetailRes?.wallet_total_balance == 0}>
                  <Text style={{...styles.txtMB, fontSize: normalize(12)}}>
                    Withdraw
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={styles.btncon}>
                <TouchableOpacity
                  disabled={getUserDetailRes?.wallet_total_balance == 0}
                  style={{
                    ...styles.amountbtn,
                    opacity:
                      getUserDetailRes?.wallet_total_balance == 0 ? 0.2 : 1,
                  }}
                  onPress={() => setAmount('1500')}>
                  <Text style={styles.txtRB12}>₹ 1500</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  disabled={getUserDetailRes?.wallet_total_balance == 0}
                  style={{
                    ...styles.amountbtn,
                    opacity:
                      getUserDetailRes?.wallet_total_balance == 0 ? 0.2 : 1,
                  }}
                  onPress={() => setAmount('2000')}>
                  <Text style={styles.txtRB12}>₹ 2000</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  disabled={getUserDetailRes?.wallet_total_balance == 0}
                  style={{
                    ...styles.amountbtn,
                    opacity:
                      getUserDetailRes?.wallet_total_balance == 0 ? 0.2 : 1,
                  }}
                  onPress={() => setAmount('3000')}>
                  <Text style={styles.txtRB12}>₹ 3000</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  disabled={getUserDetailRes?.wallet_total_balance == 0}
                  style={{
                    ...styles.amountbtn,
                    opacity:
                      getUserDetailRes?.wallet_total_balance == 0 ? 0.2 : 1,
                  }}
                  onPress={() => setAmount('5000')}>
                  <Text style={styles.txtRB12}>₹ 5000</Text>
                </TouchableOpacity>
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginVertical: normalize(25),
                }}>
                {/* <View style={styles.CalendarIcon} /> */}
                <Text
                  style={{
                    ...styles.txtMB,
                    fontSize: normalize(12),
                  }}>
                  All Transactions History
                </Text>
                {/* <Image style={styles.CalendarIcon} source={ICONS.Calendar} /> */}
              </View>
            </View>
          </>
        }
        data={getAllTransactionListRes}
        keyExtractor={(item, index) => `${index}`}
        renderItem={({item, index}) => {
          return (
            <View style={styles.listCon}>
              <View style={{...styles.fa, width: '75%'}}>
                <View style={styles.namecircle}>
                  <Text style={{color: '#D346F0', fontSize: 20}}>
                    {item?.user == null
                      ? 'W'
                      : item?.user
                          .match(/(\b\S)?/g)
                          .join('')
                          .match(/(^\S|\S$)?/g)
                          .join('')
                          .toUpperCase()}
                  </Text>
                </View>
                <View style={{width: '80%'}}>
                  <Text style={styles.txtRB12}>
                    {item?.user == null ? 'Withdraw' : item?.user}
                  </Text>
                  <Text style={styles.txtRB10}>
                    Transaction ID : {item?.transaction_id}
                  </Text>
                  <Text style={styles.txtRB10}>
                    Date : {moment(item?.created_at).format('DD.MM.YYYY')}
                  </Text>
                </View>
              </View>

              <View>
                <Text
                  style={{
                    ...styles.txtRB12,
                    color:
                      item?.transaction_type == 'CREDIT'
                        ? '#03DE73'
                        : COLORS.red,
                  }}>
                  {item?.transaction_type == 'CREDIT' ? '+' : '-'} ₹{' '}
                  {item?.request_amount}
                  {'\n'}
                </Text>
                <Text
                  style={{
                    ...styles.txtRB12,
                    color:
                      item?.status == 0
                        ? 'orange'
                        : item?.status == 2
                        ? 'red'
                        : '#03DE73',
                  }}>
                  {item?.status == 0
                    ? 'Pending'
                    : item?.status == 2
                    ? 'Rejected'
                    : 'Success'}
                </Text>
              </View>
            </View>
          );
        }}
        ListEmptyComponent={
          <Text
            style={{
              ...styles.txtRB12,
              textAlign: 'center',
              marginTop: normalize(20),
            }}>
            No data Found
          </Text>
        }
        ListFooterComponent={
          <View style={{height: normalize(80), alignItems: 'center'}}>
            {/* {paginationLoader && (
              <ActivityIndicator color={COLORS.sky} size={'large'} />
            )} */}
          </View>
        }
        // onEndReachedThreshold={0.5}
        // onEndReached={({distanceFromEnd}) => {
        //   if (distanceFromEnd > 0 && !paginationLoader) {
        //     IsInternetConnected()
        //       .then(() => {
        //         dispatch(
        //           getTransactionListRequest({
        //             type: type,
        //             page_no: page + 1,
        //             limit: 10,
        //           }),
        //         );
        //         setPage(page + 1);
        //       })
        //       .catch(() => {
        //         Toast('Network connection problem');
        //       });
        //   }
        // }}
      />

      <Modal
        isVisible={visible}
        backdropColor={COLORS.black}
        backdropOpacity={0.7}
        animationIn={'slideInUp'}
        animationOut={'slideOutDown'}
        animationInTiming={300}
        animationOutTiming={500}
        backdropTransitionOutTiming={0}
        onBackdropPress={() => {
          setVisible(false);
        }}
        onBackButtonPress={() => {
          setVisible(false);
        }}
        style={{
          margin: 0,
          alignSelf: 'center',
          width: '100%',
        }}>
        <View
          style={{
            height: '70%',
            position: 'absolute',
            bottom: 0,
            width: '100%',
            backgroundColor: COLORS.white,
            paddingTop: normalize(20),
            borderTopLeftRadius: normalize(15),
            borderTopRightRadius: normalize(15),
          }}>
          <FlatList
            showsVerticalScrollIndicator={false}
            data={getTransactionListRes}
            keyExtractor={(item, index) => `${index}`}
            renderItem={({item, index}) => {
              return (
                <View style={styles.listCon}>
                  <View style={{...styles.fa, width: '75%'}}>
                    <View style={styles.namecircle}>
                      <Text style={{color: '#D346F0', fontSize: 20}}>
                        {item?.user == null
                          ? 'U'
                          : item?.user
                              .match(/(\b\S)?/g)
                              .join('')
                              .match(/(^\S|\S$)?/g)
                              .join('')
                              .toUpperCase()}
                      </Text>
                    </View>
                    <View style={{width: '80%'}}>
                      <Text style={styles.txtRB12}>
                        {item?.user == null ? 'User' : item?.user}
                      </Text>
                      <Text style={styles.txtRB10}>
                        Transaction ID : {item?.transaction?.order_id}
                      </Text>
                      <Text style={styles.txtRB10}>
                        Date : {moment(item?.updated_at).format('DD.MM.YYYY')}
                      </Text>
                    </View>
                  </View>

                  <View>
                    <Text
                      style={{
                        ...styles.txtRB12,
                        color: '#03DE73',
                        // item?.transaction_type == 'CREDIT'
                        //   ? '#03DE73'
                        //   : COLORS.red,
                      }}>
                      {/* {item?.transaction_type == 'CREDIT' ? '+' : '-'} ₹{' '} */}
                      ₹ {item?.price}
                      {/* {'\n'} */}
                    </Text>
                    <Text
                      style={{
                        ...styles.txtRB12,
                        color:
                          item?.transaction?.status == 0
                            ? 'orange'
                            : item?.transaction?.status == 2
                            ? 'red'
                            : '#03DE73',
                      }}>
                      {item?.transaction?.status == 0
                        ? 'Pending'
                        : item?.transaction?.status == 2
                        ? 'Rejected'
                        : 'Success'}
                    </Text>
                  </View>
                </View>
              );
            }}
            ListEmptyComponent={
              <Text
                style={{
                  ...styles.txtRB12,
                  textAlign: 'center',
                  marginTop: normalize(20),
                }}>
                No data Found
              </Text>
            }
            ListFooterComponent={
              <View style={{height: normalize(80), alignItems: 'center'}}>
                {paginationLoader && (
                  <ActivityIndicator color={COLORS.sky} size={'large'} />
                )}
              </View>
            }
            onEndReachedThreshold={0.5}
            onEndReached={({distanceFromEnd}) => {
              if (distanceFromEnd > 0 && !paginationLoader) {
                IsInternetConnected()
                  .then(() => {
                    dispatch(
                      getTransactionListRequest({
                        type: type,
                        page_no: page + 1,
                        limit: 10,
                      }),
                    );
                    setPage(page + 1);
                  })
                  .catch(() => {
                    Toast('Network connection problem');
                  });
              }
            }}
          />
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default Wallet;

const styles = StyleSheet.create({
  mainCon: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  topCon: {
    height: normalize(210),
    width: '100%',
    backgroundColor: COLORS.yellow,
    alignItems: 'center',
  },
  txtMB: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(15),
    color: '#262628',
    textAlign: 'center',
  },
  txtMB12: {
    fontFamily: FONTS.Medium,
    fontSize: normalize(12),
    color: '#262628',
    textAlign: 'center',
  },
  txtRB12: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: '#262628',
  },
  txtRB10: {
    fontFamily: FONTS.Regular,
    fontSize: normalize(10),
    color: '#262628',
  },
  fa: {flexDirection: 'row', alignItems: 'center'},
  line: {
    width: '100%',
    height: 1,
    backgroundColor: COLORS.inactive,
  },
  listCon: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: normalize(20),
    width: '90%',
    alignSelf: 'center',
  },
  namecircle: {
    height: normalize(45),
    width: normalize(45),
    borderRadius: normalize(100),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E8C6EF',
    marginRight: normalize(10),
  },
  btn: {
    height: '90%',
    width: '29%',
    backgroundColor: COLORS.yellow,
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    width: '70%',
    fontFamily: FONTS.Regular,
    fontSize: normalize(12),
    color: '#262628',
  },
  recCon: {
    height: normalize(45),
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: normalize(1),
    borderRadius: normalize(5),
    borderColor: COLORS.black,
    marginTop: normalize(-15),
    backgroundColor: COLORS.white,
    paddingLeft: normalize(5),
  },
  CalendarIcon: {
    height: normalize(24),
    width: normalize(24),
    resizeMode: 'contain',
  },
  amountbtn: {
    width: '23%',
    borderWidth: normalize(1),
    borderColor: COLORS.black,
    borderRadius: normalize(5),
    paddingVertical: normalize(8),
    justifyContent: 'center',
    alignItems: 'center',
  },
  btncon: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: normalize(20),
  },
});
