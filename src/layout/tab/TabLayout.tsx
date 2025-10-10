import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from '../../components/global/icon/Icon';

const TabLayout = ({ state, descriptors, navigation }: any) => {
    const insets = useSafeAreaInsets();
    const routeList = [
        {
            route: "Dashboard",
            name: "terabox",
            icon: "video-camera"
        },
        {
            route: "Youtube",
            name: "youtube",
            icon: "youtube"
        },
        {
            route: "InstagramScreen",
            name: "instagram",
            icon: "instagram"
        },
        {
            route: "FacebookScreen",
            name: "facebook",
            icon: "facebook"
        },
        {
            route: "SubPageNav",
            name: null,
            icon: "bars"
        },
    ]
    const onPress = (route: any) => {
        if (route) {

            navigation.navigate(route)
        } else {
            null
        }
    };
    return (
        <View
            className="w-full h-24 bg-[#302b63] flex-row"
            style={{ paddingBottom: insets.bottom }}
        >
            {routeList.map((route: any, index: number) => {
                return (
                    <TouchableOpacity
                        activeOpacity={0.8}
                        key={index}
                        onPress={() => onPress(route.route)}
                        className="flex-1 justify-center items-center gap-1"
                    >
                        <Icon name={route.icon} color={state.index == index ? 'white' : "gray"} />
                        {
                            route?.name ? <Text className='text-sm text-white font-semibold'>{route?.name ? route.name : null}</Text>
                                : null
                        }
                    </TouchableOpacity>
                );
            })}
        </View>
    );
};

export default TabLayout;
