import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  TextInput,
  KeyboardAvoidingView,
  Platform, Image
} from 'react-native';
import GradientButton from '../Components/gradiantbutton';

export default function EvaluationForm({navigation}) {
  const [name, setName] = useState('');

  const handleNext = () => {
    alert(`Hello, ${name}!`);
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
  <Text style={styles.question1}>Q1. What is your name?</Text>
            <TextInput
              style={styles.input}
              placeholder="Type your name here..."
              placeholderTextColor="#999"
              value={name}
              onChangeText={setName}
            />
<TouchableOpacity 
        onPress={() =>  navigation.navigate('Eva2')}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Next →</Text>
      </TouchableOpacity>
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
  question1:{
    textAlign:'left',
     fontWeight: 'bold',
     fontSize: 18,
     color: '#2a570e',
     position: 'relative',
     top:'39',
     right:'90'
  },
  card: {
   
    width: '85%',
    backgroundColor: 'transparent',
    padding: 25,
    alignItems: 'center',
  },
  subtext:{fontSize: 24,
    fontWeight: 'bold',
    color: '#2a570e', 
    textAlign: 'center',
    position: 'relative',
      bottom:'20'},


  questionText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#2a570e', 
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor:' rgb(173, 206, 174)', 
    
   
    fontSize: 16,
    color: 'black', 
     
    borderRadius: 8,   
    
    paddingHorizontal: 15,
    marginBottom: 20,
    marginTop:50,
    width: '300',
  },
  button: {
    backgroundColor: 'transparent', // Removes the background
    paddingVertical: 10,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'right',
    
  },
  buttonText: {
    color: '#2a570e', // Standard iOS-style blue, or any color you prefer
    fontSize: 18,
    fontWeight: '600',
  },
 
  
});