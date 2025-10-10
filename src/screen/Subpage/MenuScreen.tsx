import { View, Text, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import MainWraper from '../../layout/wraper/MainWraper'
import Icon from '../../components/global/icon/Icon'
import { useNavigation } from '@react-navigation/native'

const MenuScreen = () => {
    const navigation = useNavigation()
    const ContentList = [
        {
            Route: "PinterestScreen",
            title: "Pinterest",
            icon: "pinterest"
        },
        {
            Route: "ReditScreen",
            title: "Reddit",
            icon: "reddit"
        },
        {
            Route: "XScreen",
            title: "Twitter",
            icon: "twitter"
        },
        {
            Route: "XScreen",
            title: "Twitter",
            icon: "twitter"
        },

    ]
    const naviFun = (path: any) => {
        navigation.navigate(path)
    }
    return (
        <MainWraper>
            <ScrollView className='flex-1' showsVerticalScrollIndicator={false}>
                <View className='flex-1  flex gap-10 pt-5'>
                    <View className='w-full flex gap-5 '>
                        <Text className='text-xl font-semibold text-white'>More Sites</Text>
                        <View className='w-full flex flex-row items-center justify-between gap-4 flex-wrap'>
                            {
                                ContentList.map((item, index) => {
                                    return <TouchableOpacity key={index} onPress={() => naviFun(item.Route)} className='flex items-center justify-center gap-1 ' style={{ aspectRatio: 1 }}>
                                        <View className='w-20 h-20 bg-zinc-500/30 rounded-2xl  flex items-center justify-center'>
                                            <Icon name={item.icon} size={40} color='white' />
                                        </View>
                                        <Text className='text-sm text-white'>{item.title}</Text>
                                    </TouchableOpacity>
                                })
                            }
                        </View>
                    </View>
                    <View className='w-full flex  gap-3'>
                        <Text className='text-lg  text-white'>Recent Activity</Text>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} className='w-full' >
                            <View className='w-full flex flex-row gap-5'>
                                <TouchableOpacity className='h-40 w-64 bg-zinc-500/30 rounded-lg '></TouchableOpacity>
                                <TouchableOpacity className='h-40 w-64 bg-zinc-500/30 rounded-lg '></TouchableOpacity>
                                <TouchableOpacity className='h-40 w-64 bg-zinc-500/30 rounded-lg '></TouchableOpacity>
                            </View>
                        </ScrollView>
                    </View>
                    <View className='w-full flex  gap-5'>
                        <Text className='text-lg  text-white'>Download Videos</Text>
                        <View className='w-full flex  gap-5'>
                            <TouchableOpacity className='w-full py-4 bg-zinc-600/30 rounded-xl flex flex-row items-center justify-between px-5' activeOpacity={0.8}>
                                <View className='flex flex-row items-center justify-normal gap-2'>
                                    <Icon name='video-camera' color='white' />
                                    <Text className='text-lg text-gray-300 font-semibold'>Totoal Downloades : </Text>
                                </View>
                                <View>
                                    <Icon name='arrow-right' color='gray' />
                                </View>
                            </TouchableOpacity>
                            <TouchableOpacity className='w-full py-4 bg-zinc-600/30 rounded-xl flex flex-row items-center justify-between px-5' activeOpacity={0.8}>
                                <View className='flex flex-row items-center justify-normal gap-2'>
                                    <Icon name='youtube' color='white' />
                                    <Text className='text-lg text-gray-300 font-semibold'>Totoal Downloades : </Text>
                                </View>
                                <View>
                                    <Icon name='arrow-right' color='gray' />
                                </View>
                            </TouchableOpacity>
                            <TouchableOpacity className='w-full py-4 bg-zinc-600/30 rounded-xl flex flex-row items-center justify-between px-5' activeOpacity={0.8}>
                                <View className='flex flex-row items-center justify-normal gap-2'>
                                    <Icon name='instagram' color='white' />
                                    <Text className='text-lg text-gray-300 font-semibold'>Totoal Downloades : </Text>
                                </View>
                                <View>
                                    <Icon name='arrow-right' color='gray' />
                                </View>
                            </TouchableOpacity>
                            <TouchableOpacity className='w-full py-4 bg-zinc-600/30 rounded-xl flex flex-row items-center justify-between px-5' activeOpacity={0.8}>
                                <View className='flex flex-row items-center justify-normal gap-2'>
                                    <Icon name='facebook' color='white' />
                                    <Text className='text-lg text-gray-300 font-semibold'>Totoal Downloades : </Text>
                                </View>
                                <View>
                                    <Icon name='arrow-right' color='gray' />
                                </View>
                            </TouchableOpacity>
                            <TouchableOpacity className='w-full py-4 bg-zinc-600/30 rounded-xl flex flex-row items-center justify-between px-5' activeOpacity={0.8}>
                                <View className='flex flex-row items-center justify-normal gap-2'>
                                    <Icon name='pinterest' color='white' />
                                    <Text className='text-lg text-gray-300 font-semibold'>Totoal Downloades : </Text>
                                </View>
                                <View>
                                    <Icon name='arrow-right' color='gray' />
                                </View>
                            </TouchableOpacity>
                            <TouchableOpacity className='w-full py-4 bg-zinc-600/30 rounded-xl flex flex-row items-center justify-between px-5' activeOpacity={0.8}>
                                <View className='flex flex-row items-center justify-normal gap-2'>
                                    <Icon name='reddit' color='white' />
                                    <Text className='text-lg text-gray-300 font-semibold'>Totoal Downloades : </Text>
                                </View>
                                <View>
                                    <Icon name='arrow-right' color='gray' />
                                </View>
                            </TouchableOpacity>
                            <TouchableOpacity className='w-full py-4 bg-zinc-600/30 rounded-xl flex flex-row items-center justify-between px-5' activeOpacity={0.8}>
                                <View className='flex flex-row items-center justify-normal gap-2'>
                                    <Icon name='twitter' color='white' />
                                    <Text className='text-lg text-gray-300 font-semibold'>Totoal Downloades : </Text>
                                </View>
                                <View>
                                    <Icon name='arrow-right' color='gray' />
                                </View>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </MainWraper>
    )
}

export default MenuScreen