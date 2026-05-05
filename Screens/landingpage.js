import React from 'react';
import { StyleSheet, View, ImageBackground, Image } from 'react-native';
import { useFonts, InclusiveSans_400Regular } from '@expo-google-fonts/inclusive-sans';
import GradientButton from '../Components/gradiantbutton';

// Destructure { navigation } from props
export default function Landingpage({ navigation }) {
  let [fontsLoaded] = useFonts({
    InclusiveSans_400Regular,
  });

  if (!fontsLoaded) {
    return null; 
  }

  return (
    <View style={styles.container}>
      <ImageBackground 
        source={require('../assets/mainpic.png')} 
        resizeMode="cover" 
        style={styles.image}
      >
        <Image 
          source={require('../assets/centermain.png')} 
          style={styles.logo} 
        />
        <Image 
          source={require('../assets/Line 2.png')} 
          style={styles.line1} 
        />
        <Image 
          source={require('../assets/Line 2.png')} 
          style={styles.line2} 
        />
        <Image 
          source={require('../assets/QUIZ.png')} 
          style={styles.quiz} 
        />
        
        <Image 
          source={require('../assets/writtenname.png')} 
          style={styles.title} 
        />

        <GradientButton 
          title="Let's Begin" 
          // Use navigation.navigate to go to the 'Login' screen
          onPress={() => navigation.navigate('Login')}
          customStyle={{ position:'relative', top:'10%', alignSelf: 'center' }} 
        />
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    flex: 1,
    justifyContent: 'center', 
    width: '100%',
    height: '100%',
  },
  logo:{
    position: 'relative',
    right: "3%",
    alignSelf: 'center'
  },
  title:{
    alignSelf: 'center'
  },
  quiz:{
    position: 'relative',
    left: '37%',
    bottom: '3.5%'
  },
  line1:{
    position: 'relative',
    left: '20%',
    bottom: '1.9%'
  },
  line2:{
    position: 'relative',
    left: '59%',
    bottom: '2.2%'
  }
});

