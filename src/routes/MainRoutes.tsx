import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashNavi from '../navigations/SplashNavigation/SplashNavi';
const Stack = createNativeStackNavigator();

const MainRoutes = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name='Home' component={SplashNavi} />
        </Stack.Navigator>

    )
}

export default MainRoutes