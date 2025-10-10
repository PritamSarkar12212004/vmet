import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import DashBoardScreen from '../../screen/MainScreen/DashBoardScreen';
import TabLayout from '../../layout/tab/TabLayout';
import YoutubeScreen from '../../screen/MainScreen/YoutubeScreen';
import InstagramScreen from '../../screen/MainScreen/InstagramScreen';
import FacebookScreen from '../../screen/MainScreen/FacebookScreen';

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
        </Tab.Navigator>
    );
};

export default MainNavigation;
