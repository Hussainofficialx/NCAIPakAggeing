import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  Pressable, 
  KeyboardAvoidingView, 
  Platform, ImageBackground
} from 'react-native';
import GradientButton from '../Components/gradiantbutton';

export default function LoginPage({ navigation }) {
  return (
   <View style={styles.container}>
         <ImageBackground 
           source={require('../assets/mainpic.png')} 
           resizeMode="cover" 
           style={styles.image}
         >
            <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <View style={styles.innerContainer}>
        
        {/* Header Section */}
        <View style={styles.header}>
          <Text style={styles.title}>Welcome To PakAgeing</Text>
       
        </View>

        {/* Form Section */}
        <View style={styles.card}>
          
          <View style={styles.inputContainer}>
            {/* Simple Text placeholder for Mail icon */}
            <Text style={styles.iconPlaceholder}></Text>
            <TextInput 
              placeholder="Email Address" 
              style={styles.input}
              placeholderTextColor="#94a3b8"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputContainer}>
            {/* Simple Text placeholder for Lock icon */}
            <Text style={styles.iconPlaceholder}></Text>
            <TextInput 
              placeholder="Password" 
              secureTextEntry 
              style={styles.input}
              placeholderTextColor="#94a3b8"
            />
          </View>

          <Pressable style={styles.forgotPassword}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </Pressable>

        
                <GradientButton 
                  title="Login" 
                  // Use navigation.navigate to go to the 'Login' screen
                  onPress={() => navigation.navigate('Eva')}
                  customStyle={{ position:'relative', top:'-2%', alignSelf: 'center', width: '230' }} 
                />

        </View>

        {/* Footer Section */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <Pressable>
            <Text style={styles.signUpText}>Sign Up</Text>
          </Pressable>
        </View>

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
   image: {
    flex: 1,
    justifyContent: 'center', 
    width: '100%',
    height: '100%',
   
  },
  innerContainer: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  header: {
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#2a570e',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
    marginTop: 8,
  },
  card: {
    backgroundColor:'transparent',
    borderRadius: 24,
    padding: 24,
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'Transparent',
    borderRadius: 16,
    marginBottom: 16,
    paddingHorizontal: 16,
    height: 56,
    borderBottomWidth: 1,          
    borderBottomColor:   '#2a570e',
    paddingBottom: 3,
    
  },
  iconPlaceholder: {
    marginRight: 12,
    fontSize: 18,
    color: '#94a3b8',
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#1e293b',
    position:'relative',
    right:'20',
    top:'6',
    
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 24,
    
  },
  forgotText: {
    color: '#2a570e',
    fontSize: 14,
    fontWeight: '600',
  },
  loginButton: {
    backgroundColor: '#2a570e',
    borderRadius: 16,
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    marginRight: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 32,
    position: 'relative',
    bottom:'40'
  },
  footerText: {
    color: '#64748b',
    fontSize: 15,
    
  },
  signUpText: {
    color: '#2a570e',
    fontSize: 15,
    fontWeight: '700',
  },
});