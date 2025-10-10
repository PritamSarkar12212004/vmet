import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import DashBoardScreen from '../../screen/MainScreen/DashBoardScreen';
import TabLayout from '../../layout/tab/TabLayout';
import YoutubeScreen from './YoutubeScreen';
import InstagramScreen from './InstagramScreen';
import FacebookScreen from './FacebookScreen';
import XScreen from './XScreen';

const Tab = createBottomTabNavigator();

const MainNavigation = () => {
    return (
        <Tab.Navigator
            screenOptions={{ headerShown: false }}
            tabBar={props => <TabLayout {...props} />}
        >
            <Tab.Screen name="Dashboard" component={DashBoardScreen} />
            <Tab.Screen name="Youtube" component={YoutubeScreen} />
            <Tab.Screen name="InstagramScreen" component={InstagramScreen} />
            <Tab.Screen name="FacebookScreen" component={FacebookScreen} />
            <Tab.Screen name="XScreen" component={XScreen} />
        </Tab.Navigator>
    );
};

export default MainNavigation;
