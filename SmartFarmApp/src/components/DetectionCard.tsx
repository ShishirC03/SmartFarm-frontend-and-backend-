import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

interface DetectionCardProps {
  time: string;
  type: string;
  description: string;
  imageUri: string;
}

const DetectionCard: React.FC<DetectionCardProps> = ({ time, type, description, imageUri }) => {
  return (
    <View style={styles.card}>
      <View>
        <Text style={styles.label}>Last Detection</Text>
        <Text style={styles.mainText}>{type} at {time}</Text>
        <Text style={styles.subText}>{description}</Text>
      </View>
      <Image source={{ uri: imageUri }} style={styles.image} />
    </View>
  );
};

export default DetectionCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
    height: 108,
  },
  label: {
    fontSize: 14,
    color: '#777',
  },
  mainText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginVertical: 2,
    color: '#333',
  },
  subText: {
    fontSize: 14,
    color: '#555',
  },
  image: {
    width: 130,
    height: 70,
    borderRadius: 8,
  },
});
