import React, { useState } from 'react'
import MainWraper from '../../layout/wraper/MainWraper'
import MainHeader from '../../layout/header/MainHeader'
import { Text, TextInput, TouchableOpacity, View } from 'react-native'
import Icon from '../../components/global/icon/Icon'
import useClipboardFunc from '../../hooks/function/useClipboardFunc'

const DashBoardScreen = () => {
    const [active, isactive] = useState<any>(null)
    const ClipboardFun = async () => {
        const clip = await useClipboardFunc()
        isactive(clip)
    }
    return (
        <MainWraper>
            <MainHeader />
            <View className='flex-1 flex items-center justify-between'>
                <View className='w-full pt-10'>
                    <View className='w-full flex '>
                        <View className='absolute top-3 pl-4'>
                            <Icon name="search" color='gray' />
                        </View>
                        <TextInput className='bg-zinc-600/30 w-full h-14 rounded-[20px] px-14 placeholder:text-zinc-500 placeholder:font-semibold font-semibold text-white' placeholder='Paste Terabox link here' value={active} onChangeText={(text) => isactive(text)} />
                        {
                            active?.length > 0 ? <TouchableOpacity activeOpacity={0.8} onPress={() => isactive("")} className='absolute right-0 top-3 pr-4'>
                                <Icon name="close" color='pink' />
                            </TouchableOpacity> : <TouchableOpacity onPress={() => ClipboardFun()} activeOpacity={0.8} className='absolute right-0 top-3 pr-4'>
                                <Icon name="clone" color='pink' />
                            </TouchableOpacity>
                        }
                    </View>
                </View>
                {
                    active?.length > 0 ? <TouchableOpacity className='w-full h-14 bg-blue-500 rounded-[20px] flex items-center justify-center '>
                        <Text className='text-lg text-white font-semibold'>Get Video</Text>
                    </TouchableOpacity> : null
                }

            </View>
        </MainWraper>
    )
}

export default DashBoardScreen