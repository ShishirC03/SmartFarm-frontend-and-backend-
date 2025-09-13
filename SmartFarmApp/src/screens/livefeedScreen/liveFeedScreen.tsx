import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MainStackParamList } from '../../navigation/mainStakeNavigator/mainStakeNavigator';

import BackArrow from '../../assets/svg/BackArrow';

type LiveFeedNavProp = NativeStackNavigationProp<
  MainStackParamList,
  'LiveFeedScreen'
>;

const LiveFeedScreen = () => {
  const navigation = useNavigation<LiveFeedNavProp>();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <BackArrow width={24} height={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Live Camera</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Camera Preview */}
      <Image
        source={{ uri: 'https://i.ibb.co/3rS7L9j/camera.png' }} // example image, tu apna rakh sakta hai
        style={styles.cameraImage}
        resizeMode="contain"
      />

      {/* Button */}
      <TouchableOpacity style={styles.scareButton}>
        <Text style={styles.scareText}>Scare</Text>
      </TouchableOpacity>
    </View>
  );
};

export default LiveFeedScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  cameraImage: {
    width: '100%',
    height: 250,
    marginTop: 10,
  },
  scareButton: {
    backgroundColor: '#B9EAB5',
    padding: 14,
    borderRadius: 12,
    margin: 20,
    alignItems: 'center',
  },
  scareText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
});
