import React from 'react';
import { ScrollView, Text, StyleSheet } from 'react-native';
import Header from '../../components/Header';
import DetectionCard from '../../components/DetectionCard';
import AlertCard from '../../components/AlertCard';
import ActionButton from '../../components/ActionButton';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MainStackParamList } from '../../navigation/rootStackParamList';

type DashboardNavProp = NativeStackNavigationProp<
  MainStackParamList,
  'DashboardScreen'
>;

const DashboardScreen = () => {
  const navigation = useNavigation<DashboardNavProp>();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 20 }}
    >
      <Header
        title="Dashboard"
        avatarUri="https://randomuser.me/api/portraits/men/32.jpg"
        onAvatarPress={() => navigation.navigate('ProfileScreen')}
      />

      <Text style={styles.welcome}>Welcome, Farmer Noah</Text>

      <DetectionCard
        time="2:30 PM"
        type="Dog"
        description="Detected near the north fence"
        imageUri="https://placedog.net/200/200"
      />

      <AlertCard count={3} />

      <ActionButton
        text="Live Feed"
        backgroundColor="#B9EAB5"
        onPress={() => navigation.navigate('LiveFeedScreen')}
      />
      <ActionButton text="Trigger Scare" backgroundColor="#EAEAEA" />
    </ScrollView>
  );
};

export default DashboardScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
  },
  welcome: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 50,
    marginBottom: 12,
    color: '#333',
  },
});
