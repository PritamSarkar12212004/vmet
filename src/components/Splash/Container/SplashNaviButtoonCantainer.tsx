import { View } from 'react-native'
import React from 'react'
import SplashNaviButton from '../Buttons/SplashNaviButton'

const SplashNaviButtoonCantainer = ({ buttons }: {
    buttons: { item: string }[]
}) => {
    return (
        <View className='w-full flex flex-row items-center justify-between gap-10'>
            {
                buttons.map((item, index) => {
                    return <SplashNaviButton key={index} content={item.item} />

                })
            }
        </View>
    )
}

export default SplashNaviButtoonCantainer