import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashNavi from '../navigations/SplashNavigation/SplashNavi';
import mainNavigation from '../navigations/MainNavigation/mainNavigation';
import SubPageNavigation from '../navigations/SubPage/SubPageNavigation';
const Stack = createNativeStackNavigator();

const MainRoutes = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName='MainNav'>
            <Stack.Screen name='SplashNav' component={SplashNavi} />
            <Stack.Screen name='MainNav' component={mainNavigation} />
            <Stack.Screen name='SubPageNav' component={SubPageNavigation} options={{
                animation: "fade"
            }} />
        </Stack.Navigator>

    )
}

export default MainRoutes