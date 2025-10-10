import { View, Text } from 'react-native'
import React from 'react'
import MainWraper from '../../layout/wraper/MainWraper'
import SplashNaviButtoonCantainer from '../../components/Splash/Container/SplashNaviButtoonCantainer'
import { MotiView } from 'moti'

const SplashScreen = () => {
    const buttons = [
        {
            item: "Get Started"
        },
    ]
    return (
        <MainWraper>
            <View className='flex-1 flex items-center justify-between pb-12 pt-4'>
                <View className='flex-1 w-full '>
                    <View className='w-full flex justify-items-start  items-start'>
                        <View className='flex flex-row gap-2 items-center'>
                            <View className='flex flex-row items-center justify-center'>
                                <MotiView
                                    from={{ scale: 0.5 }}
                                    animate={{ scale: 1 }}
                                    transition={{
                                        type: 'timing',
                                        duration: 1500,
                                        repeat: Infinity,
                                    }}
                                    style={{
                                        height: 28,
                                        width: 28,
                                        borderRadius: 100,
                                        backgroundColor: '#1B3C53',
                                    }}
                                />

                                <MotiView
                                    from={{ scale: 0.5 }}
                                    animate={{ scale: 1 }}
                                    transition={{
                                        type: 'timing',
                                        duration: 1500,
                                        repeat: Infinity,
                                    }}
                                    style={{
                                        height: 28,
                                        width: 28,
                                        borderRadius: 100,
                                        backgroundColor: '#234C6A',
                                    }}
                                />

                            </View>
                            <View>
                                <Text className='text-lg font-bold text-white'>VMet</Text>
                            </View>
                        </View>
                    </View>
                    <View className='flex-1 flex  justify-center gap-3 '>
                        <Text className='text-5xl text-white/50 font-semibold leading-tight'>
                            Download your
                        </Text>
                        <Text className='text-5xl text-white/90 leading-tight font-semibold'>
                            favorite video
                        </Text>
                        <Text className='text-5xl text-white/80 leading-tight font-semibold'>
                            instantly
                        </Text>
                        <Text className='text-5xl text-white/60 leading-tight font-semibold'>
                            Save and watch
                        </Text>
                        <Text className='text-5xl text-white/60 leading-tight font-semibold'>
                            offline
                        </Text>
                    </View>
                </View>
                <View className='w-full flex items-center justify-center px-4'>
                    <SplashNaviButtoonCantainer buttons={buttons} />
                </View>
            </View>
        </MainWraper>
    )
}

export default SplashScreen