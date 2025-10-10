import { View, Text } from 'react-native'
import React from 'react'
import MainWraper from '../../layout/wraper/MainWraper'
import SplashNaviButtoonCantainer from '../../components/Splash/Container/SplashNaviButtoonCantainer'

const SplashScreen = () => {
    const buttons = [
        {
            item: "Get Started"
        },
    ]
    return (
        <MainWraper>
            <View className='flex-1 flex items-center justify-between pb-12'>
                <View></View>
                <View className='w-full flex items-center justify-center px-4'>
                    <SplashNaviButtoonCantainer buttons={buttons} />
                </View>
            </View>
        </MainWraper>
    )
}

export default SplashScreen