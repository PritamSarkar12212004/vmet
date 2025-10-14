import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import Icon from '../../components/global/icon/Icon'
import { useNavigation } from '@react-navigation/native'

const MainHeader = () => {
    const navigation = useNavigation()
    return (
        <View className='w-full flex flex-row items-center justify-between'>
            <View>
                <Text className='text-xl text-white font-bold leading-loose tracking-widest underline underline-offset-4'>Vmet</Text>
            </View>
            <View className='flex flex-row items-center justify-center gap-3'>
                <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate("DownloadScreen")} className='p-3 bg-zinc-600/30 rounded-full flex items-center justify-center'>
                    <Icon name='download' color='orange' size={20} />
                </TouchableOpacity>
                <TouchableOpacity activeOpacity={0.8} className='p-3 bg-zinc-600/30 rounded-full flex items-center justify-center'>
                    <Icon name='bell' color='red' size={20} />
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default MainHeader