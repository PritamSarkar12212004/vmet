import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MenuScreen from '../../screen/Subpage/MenuScreen';
import PinterestScreen from '../../screen/Subpage/PinterestScreen';
import ReditScreen from '../../screen/Subpage/ReditScreen';
import XScreen from '../../screen/Subpage/XScreen';
import DownloadScreen from '../../screen/Subpage/DownloadScreen';
import NotificationScreen from '../../screen/Subpage/NotificationScreen';
import VideoPlayearScreen from '../../screen/Subpage/VideoPlayearScreen';
const Stack = createNativeStackNavigator();

const SubPageNavigation = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false, animation: 'ios_from_right' }} initialRouteName='VideoPlayearScreen' >
            <Stack.Screen name='Menu' component={MenuScreen} />
            <Stack.Screen name='PinterestScreen' component={PinterestScreen} />
            <Stack.Screen name='ReditScreen' component={ReditScreen} />
            <Stack.Screen name='XScreen' component={XScreen} />
            <Stack.Screen name='DownloadScreen' component={DownloadScreen} />
            <Stack.Screen name='NotificationScreen' component={NotificationScreen} />
            <Stack.Screen name='VideoPlayearScreen' options={{
                animation: "fade"
            }} component={VideoPlayearScreen} />
        </Stack.Navigator>
    )
}

export default SubPageNavigation