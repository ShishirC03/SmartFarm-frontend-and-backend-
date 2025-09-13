import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

interface HistoryItemProps {
  title: string;
  date: string;
  imageUri: string;
}

const HistoryItem: React.FC<HistoryItemProps> = ({ title, date, imageUri }) => {
  return (
    <View style={styles.item}>
      <Image source={{ uri: imageUri }} style={styles.image} />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.date}>{date}</Text>
      </View>
    </View>
  );
};

export default HistoryItem;

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    height: 72,
  },
  image: {
    width: 56,
    height: 56,
    borderRadius: 8,
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 2,
    color: '#333',
  },
  date: {
    fontSize: 14,
    color: '#777',
  },
});
