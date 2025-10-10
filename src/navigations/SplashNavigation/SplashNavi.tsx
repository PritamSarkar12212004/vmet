import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../../screen/SplashScreen/SplashScreen';
const Stack = createNativeStackNavigator();

const SplashNavi = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name='splash-1    ' component={SplashScreen} />
        </Stack.Navigator>
    )
}

export default SplashNavi