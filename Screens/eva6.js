import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Image
} from 'react-native';
import LottieView from 'lottie-react-native'; // 1. Import Lottie

export default function EvaluationForm6({ navigation }) {
  const [name, setName] = useState('');
  const [showSuccess, setShowSuccess] = useState(false); // 2. State to toggle animation

  const handleNext = () => {
    setShowSuccess(true); 
    
    
    setTimeout(() => {
      navigation.navigate('FamQ1');
      
      setShowSuccess(false); 
    }, 2000);
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../assets/main3.png')}
        resizeMode="cover"
        style={styles.backgroundImage}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.overlay}
        >
          <View style={styles.card}>
            <Text style={styles.questionText}>PakAgeing</Text>
            <Text style={styles.subtext}>Demographic Profile</Text>

            <Image
              source={require('../assets/Linemain.png')}
              style={styles.logo}
            />

            {/* 3. Conditional Rendering: Show Animation OR Form */}
            {!showSuccess ? (
              <>
                <Text style={styles.question1}>Q6. Which city do you live in?</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your city..."
                  placeholderTextColor="#999"
                  value={name}
                  onChangeText={setName}
                />
                <TouchableOpacity
                  onPress={handleNext} // Trigger the new handler
                  style={styles.button}
                >
                  <Text style={styles.buttonText}>Next →</Text>
                </TouchableOpacity>
              </>
            ) : (
              <View style={{ alignItems: 'center', marginTop: 40 }}>
                <LottieView
                  source={require('../assets/Success.json')} // Ensure you have a json file here
                  autoPlay
                  loop={false}
                  style={{ width: 200, height: 200 }}
                />
                <Text style={[styles.subtext, { marginTop: 10 }]}>
                  Personal Form Completed!
                </Text>
              </View>
            )}
          </View>
        </KeyboardAvoidingView>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(45, 215, 33, 0.16)',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 60,
  },
  question1: {
    textAlign: 'left',
    fontWeight: 'bold',
    fontSize: 18,
    color: '#2a570e',
    position: 'relative',
    top: 39,
    right: 65
  },
  card: {
    width: '85%',
    backgroundColor: 'transparent',
    padding: 25,
    alignItems: 'center',
  },
  subtext: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2a570e',
    textAlign: 'center',
    position: 'relative',
    bottom: 20
  },
  questionText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#2a570e',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor: 'rgb(173, 206, 174)',
    fontSize: 16,
    color: 'black',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 20,
    marginTop: 50,
    width: 300,
  },
  button: {
    backgroundColor: 'transparent',
    paddingVertical: 10,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'flex-end', // Corrected from 'right' to 'flex-end'
  },
  buttonText: {
    color: '#2a570e',
    fontSize: 18,
    fontWeight: '600',
  },
  logo: {
    // Add your logo styles back if needed
  }
});