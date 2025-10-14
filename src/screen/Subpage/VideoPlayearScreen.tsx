import { View, Text, TouchableOpacity } from 'react-native'
import React, { useRef, useState } from 'react'
import VideoPlayerHeader from '../../layout/header/VideoPlayerHeader'
import { Video, VideoRef } from 'react-native-video'
import Icon from '../../components/global/icon/Icon'

const VideoPlayearScreen = () => {
    // const { streamUrl, videoTitle } = useRoute().params
    const videoRef = useRef<VideoRef>(null);
    const [oprions, setOptions] = useState(true)
    const [posd, setPosd] = useState(false)
    const [mute, setMute] = useState(false)

    const playFunc = () => {
        setPosd(!posd)
    }
    return (
        <View className='flex-1 bg-black '>
            <View className='relative'>
                <VideoPlayerHeader />
            </View>
            <View className='flex-1 relative'>
                <View className=' w-full absolute bottom-0 pb-20'>
                    <View className='w-full flex flex-row items-center justify-center '>
                        <TouchableOpacity activeOpacity={0.8} onPress={() => playFunc()}>
                            {
                                posd ? <Icon name='play' size={40} color='white' /> : <Icon name='pause' size={40} color='white' />


                            }
                        </TouchableOpacity>
                    </View>
                </View>
                <Video
                    paused={posd}
                    muted={mute}
                    ref={videoRef}
                    source={{ uri: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4" }} style={{
                        width: "100%",
                        height: "100%"
                    }} />

            </View>
        </View>
    )
}

export default VideoPlayearScreen