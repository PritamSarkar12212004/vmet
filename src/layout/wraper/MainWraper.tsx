import React from 'react'
import LinearGradient from 'react-native-linear-gradient'

const MainWraper = ({ children }: any) => {
    return (
        <LinearGradient colors={['#0f0c29', '#302b63', '#24243e']} style={{ flex: 1, paddingHorizontal: 12, paddingVertical: 5 }} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
            {children}
        </LinearGradient>
    )
}

export default MainWraper