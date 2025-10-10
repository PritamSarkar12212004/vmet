import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MenuScreen from '../../screen/Subpage/MenuScreen';
import PinterestScreen from '../../screen/Subpage/PinterestScreen';
import ReditScreen from '../../screen/Subpage/ReditScreen';
import XScreen from '../../screen/Subpage/XScreen';
import DownloadedScreen from '../../screen/Subpage/DownloadedScreen';
import DownloadingScreen from '../../screen/Subpage/DownloadingScreen';
import NotificationScreen from '../../screen/Subpage/NotificationScreen';
const Stack = createNativeStackNavigator();

const SubPageNavigation = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false, animation: 'ios_from_right' }} initialRouteName='Menu' >
            <Stack.Screen name='Menu' component={MenuScreen} />
            <Stack.Screen name='PinterestScreen' component={PinterestScreen} />
            <Stack.Screen name='ReditScreen' component={ReditScreen} />
            <Stack.Screen name='XScreen' component={XScreen} />
            <Stack.Screen name='DownloadedScreen' component={DownloadedScreen} />
            <Stack.Screen name='DownloadingScreen' component={DownloadingScreen} />
            <Stack.Screen name='NotificationScreen' component={NotificationScreen} />
        </Stack.Navigator>
    )
}

export default SubPageNavigation