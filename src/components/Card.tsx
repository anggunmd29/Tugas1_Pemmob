import React from 'react';
import {
  View,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

const Card: React.FC<CardProps> = ({
  children,
  style,
}) => {
  return (
    <View style={[styles.card, style]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
 // Di file Card.tsx, update warna background card
card: {
  backgroundColor: '#e0b4c8', // Soft creamy white (tidak putih polos)
  padding: 24,
  borderRadius: 32,
  shadowColor: '#d3ab95',
  shadowOffset: {
    width: 0,
    height: 6,
  },
  shadowOpacity: 0.2,
  shadowRadius: 12,
  elevation: 8,
  marginVertical: 12,
  marginHorizontal: 4,
  borderWidth: 1,
  borderColor: '#f3cbb4',
  overflow: 'hidden',
},
});

export default Card;