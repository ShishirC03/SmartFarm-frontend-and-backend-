import React from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import HistoryItem from '../../components/HistoryItem';

const DetectionHistoryScreen = () => {
  const historyData = [
    { id: '1', title: 'Animal Intrusion Detected', date: 'July 20, 2024, 10:30 AM', imageUri: 'https://placedog.net/80/80' },
    { id: '2', title: 'Animal Intrusion Detected', date: 'July 19, 2024, 03:45 PM', imageUri: 'https://placekitten.com/80/80' },
    { id: '3', title: 'Animal Intrusion Detected', date: 'July 18, 2024, 08:15 AM', imageUri: 'https://placebear.com/80/80' },
    { id: '4', title: 'Animal Intrusion Detected', date: 'July 17, 2024, 06:00 PM', imageUri: 'https://placekitten.com/81/81' },
    { id: '5', title: 'Animal Intrusion Detected', date: 'July 16, 2024, 11:20 AM', imageUri: 'https://placebear.com/81/81' },
    { id: '6', title: 'Animal Intrusion Detected', date: 'July 15, 2024, 02:50 PM', imageUri: 'https://placedog.net/81/81' },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.headerTitle}>Detection History</Text>

      {/* List */}
      <FlatList
        data={historyData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <HistoryItem
            title={item.title}
            date={item.date}
            imageUri={item.imageUri}
          />
        )}
        contentContainerStyle={{ paddingVertical: 12 }}
      />
    </View>
  );
};

export default DetectionHistoryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 12,
    color: '#333',
  },
});
