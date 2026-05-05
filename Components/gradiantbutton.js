// File: components/GradientButton.js
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function GradientButton({ title, onPress, customStyle }) {
  return (
    // TouchableOpacity makes it clickable
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={[styles.container, customStyle]}>
      
      {/* LinearGradient provides the exact background from your image */}
      <LinearGradient
        colors={['#86ce72', '#64a66a']} // Precise match from light green to darker green
        start={{ x: 0, y: 0.5 }} // Gradient starts from the top center
        end={{ x: 0, y: 1.0 }}   // Gradient finishes at the bottom center
        style={styles.gradient}
      >
        <Text style={styles.text}>{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '60%', // Flexible width
    shadowColor: '#000', // Subtle shadow to make it pop like the image
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3, // Android shadow
  },
  gradient: {
    paddingVertical: 15, // Gives the button height
    paddingHorizontal: 25,
    borderRadius: 50, // This is what creates the "pill" shape
    alignItems: 'center', // Centers text vertically/horizontally
    justifyContent: 'center',
  },
  text: {
    color: '#ffffff', // Darker green text to complement the gradient
    fontSize: 25,
    fontWeight: 'bold',
    fontFamily: 'InclusiveSans_400Regular', // You can use Inclusive Sans here if you set it up!
  },
});