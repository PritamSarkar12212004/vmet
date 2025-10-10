import { Text, TouchableOpacity } from 'react-native'
import React from 'react'
import ButtonColor from '../../../constant/color/ButtonColor'

const SplashNaviButton = ({ content }: {
    content: string
}) => {
    return (
        <TouchableOpacity className='flex-auto py-4 rounded-[25px] flex items-center justify-center' style={{ backgroundColor: "white" }} activeOpacity={0.8}>
            <Text className='font-bold text-lg' style={{ color: ButtonColor.secoundry }}>
                {
                    content ? content : "Null"
                }
            </Text>
        </TouchableOpacity>
    )
}

export default SplashNaviButton