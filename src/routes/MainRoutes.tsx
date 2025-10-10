import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashNavi from '../navigations/SplashNavigation/SplashNavi';
import mainNavigation from '../navigations/MainNavigation/mainNavigation';
const Stack = createNativeStackNavigator();

const MainRoutes = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName='MainNav'>
            <Stack.Screen name='SplashNav' component={SplashNavi} />
            <Stack.Screen name='MainNav' component={mainNavigation} />
        </Stack.Navigator>

    )
}

export default MainRoutes