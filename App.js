import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';


import Landingpage from './Screens/landingpage';
import LoginPage from './Screens/login';
import EvaluationForm from './Screens/evaluation';
import EvaluationForm2 from './Screens/evaluation2';
import EvaluationForm3 from './Screens/eva3';
import EvaluationForm4 from './Screens/eva4';
import EvaluationForm5 from './Screens/eva5';
import EvaluationForm6 from './Screens/eva6';
import Familyquestion1 from './Screens/FamilyProfile/quesone';


const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>




      
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Landingpage" component={Landingpage} />
        <Stack.Screen name="Login" component={LoginPage} />
        <Stack.Screen name="Eva" component={EvaluationForm} />
         <Stack.Screen name="Eva2" component={EvaluationForm2} />
         <Stack.Screen name="Eva3" component={EvaluationForm3} />
         <Stack.Screen name="Eva4" component={EvaluationForm4} />
         <Stack.Screen name="Eva5" component={EvaluationForm5} />
         <Stack.Screen name="Eva6" component={EvaluationForm6} />
          <Stack.Screen name="FamQ1" component={Familyquestion1} />



      </Stack.Navigator>
    </NavigationContainer>
  );
}
