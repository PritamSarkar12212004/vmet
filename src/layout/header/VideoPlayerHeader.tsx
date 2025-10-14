import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import Icon from '../../components/global/icon/Icon'

const VideoPlayerHeader = () => {
    return (
        <View className='w-full flex flex-row items-center justify-between absolute top-0 px-4'>
            <TouchableOpacity>
                <Icon name='arrow-left' color='white' size={27} />
            </TouchableOpacity>
        </View>
    )
}

export default VideoPlayerHeader