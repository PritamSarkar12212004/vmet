import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Image, ScrollView } from 'react-native'
import React, { useState } from 'react'
import MainHeader from '../../layout/header/MainHeader'
import Icon from '../../components/global/icon/Icon'
import useClipboardFunc from '../../hooks/function/useClipboardFunc'
import MainWraper from '../../layout/wraper/MainWraper'
import useYoutubeDownloadCall from '../../hooks/call/youtube/useYoutubeInfoCall'
import useYoutubeVideoDownloader from '../../hooks/call/youtube/useYoutubeVideoDownloader'

const YoutubeScreen = () => {
    const [active, isactive] = useState<any>(null)
    const [selectedQuality, setSelectedQuality] = useState<string | null>(null)

    const ClipboardFun = async () => {
        const clip = await useClipboardFunc()
        isactive(clip)
    }

    const [loading, setLoading] = useState<boolean>(false)
    const [downLoading, setdownLoading] = useState<boolean>(false)
    const [data, setData] = useState<null | {
        thumbnail: string,
        categories: string[],
        channel: string,
        channel_url: string,
        comment_count: number,
        description: string,
        duration_seconds: number,
        like_count: number,
        tags: string[],
        title: string,
        upload_date: string,
        uploader: string,
        view_count: number
        qualities: {
            quality: string,
            has_audio: boolean,
            extension: string,
            filesize: number | null,
            video_codec: string,
            audio_codec: string | null
        }[]
    }>(null)

    const getInfo = () => {
        setLoading(true)
        setSelectedQuality(null)
        setData(null)
        useYoutubeDownloadCall(active, setData, setLoading)
    }



    const formatNumber = (num: number | null | undefined) => {
        if (num == null || isNaN(num)) return '0'
        if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
        if (num >= 1000) return (num / 1000).toFixed(1) + 'K'
        return num.toString()
    }

    const formatDuration = (seconds: number) => {
        const minutes = Math.floor(seconds / 60)
        const remainingSeconds = seconds % 60
        return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`
    }

    const formatDate = (dateStr: string | null | undefined) => {
        if (!dateStr) return 'Unknown date'
        const year = dateStr.substring(0, 4)
        const month = dateStr.substring(4, 6)
        const day = dateStr.substring(6, 8)
        return `${day}-${month}-${year}`
    }

    const formatFileSize = (bytes: number | null) => {
        if (!bytes) return 'Unknown size'
        if (bytes < 1024) return bytes + ' B'
        if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB'
        return (bytes / 1048576).toFixed(1) + ' MB'
    }

    return (
        <MainWraper>
            <MainHeader />
            <View className='flex-1 relative'>
                {/* Search Section */}
                <View className='pt-4'>
                    <View className='flex-row items-center bg-zinc-800/50 rounded-2xl px-4 h-14'>
                        <Icon name="search" color='gray' size={20} />
                        <TextInput
                            className='flex-1 ml-3 text-white font-semibold'
                            placeholder='Paste YouTube link here'
                            placeholderTextColor="#9CA3AF"
                            value={active}
                            onChangeText={isactive}
                        />
                        {active?.length > 0 ? (
                            <TouchableOpacity
                                onPress={() => {
                                    isactive("")
                                    setData(null)
                                    setSelectedQuality(null)
                                }}
                                className='p-2'
                            >
                                <Icon name="close" color='#EC4899' size={20} />
                            </TouchableOpacity>
                        ) : (
                            <TouchableOpacity onPress={ClipboardFun} className='p-2'>
                                <Icon name="clone" color='#EC4899' size={20} />
                            </TouchableOpacity>
                        )}
                    </View>
                </View>

                {/* Content Area */}
                <ScrollView className='flex-1' showsVerticalScrollIndicator={false}>
                    {data ? (
                        <View className='mb-4 mt-4'>
                            {/* Thumbnail with Duration */}
                            <View className='relative rounded-2xl overflow-hidden'>
                                <TouchableOpacity activeOpacity={1}>
                                    <Image
                                        source={{ uri: data.thumbnail }}
                                        className='w-full'
                                        style={{ aspectRatio: 16 / 9 }}
                                        resizeMode='cover'
                                    />
                                </TouchableOpacity>
                                <View className='absolute bottom-2 right-2 bg-black/80 px-2 py-1 rounded'>
                                    <Text className='text-white text-xs font-bold'>
                                        {formatDuration(data.duration_seconds)}
                                    </Text>
                                </View>
                            </View>

                            <Text className='text-white text-lg font-bold mt-4 leading-6'>
                                {data.title}
                            </Text>

                            <View className='flex-row justify-between items-center mt-3'>
                                <View className='flex-row items-center'>
                                    <View className='w-10 h-10 bg-pink-500 rounded-full items-center justify-center'>
                                        <Text className='text-white font-bold text-sm'>
                                            {data.channel?.charAt(0) || 'Y'}
                                        </Text>
                                    </View>
                                    <View className='ml-3'>
                                        <Text className='text-white font-semibold'>
                                            {data.channel}
                                        </Text>
                                        <Text className='text-gray-400 text-xs'>
                                            {formatNumber(data.view_count)} views
                                        </Text>
                                    </View>
                                </View>

                                <View className='flex-row items-center gap-4'>
                                    <View className='items-center'>
                                        <Icon name="thumbs-up" color='#10B981' size={18} />
                                        <Text className='text-gray-400 text-xs mt-1'>
                                            {formatNumber(data.like_count)}
                                        </Text>
                                    </View>
                                    <View className='items-center'>
                                        <Icon name="comment" color='#60A5FA' size={18} />
                                        <Text className='text-gray-400 text-xs mt-1'>
                                            {formatNumber(data.comment_count)}
                                        </Text>
                                    </View>
                                </View>
                            </View>

                            <View className='flex-row flex flex-wrap items-center mt-4 gap-2'>
                                <Text className='text-gray-400 text-sm'>
                                    Uploaded: {formatDate(data.upload_date)}
                                </Text>
                                {data.categories && data.categories.length > 0 && (
                                    <View className='flex-row flex-wrap mt-1'>
                                        {data.categories.slice(0, 3).map((category, index) => (
                                            <View
                                                key={index}
                                                className='bg-blue-500/20 px-2 py-1 rounded-full mr-2'
                                            >
                                                <Text className='text-blue-400 text-xs'>
                                                    {category}
                                                </Text>
                                            </View>
                                        ))}
                                    </View>
                                )}
                            </View>

                            {data.qualities && data.qualities.length > 0 && (
                                <View className='mt-4'>
                                    <Text className='text-white font-semibold mb-3 text-lg'>
                                        Select Quality
                                    </Text>
                                    <View className='flex-row flex-wrap gap-2'>
                                        {data.qualities.map((quality, index) => (
                                            <TouchableOpacity
                                                key={index}
                                                onPress={() => setSelectedQuality(quality.quality)}
                                                className={`px-4 py-3 rounded-2xl border-2 ${selectedQuality === quality.quality
                                                    ? 'bg-blue-500/20 border-blue-500'
                                                    : 'bg-zinc-800/30 border-zinc-600'
                                                    }`}
                                            >
                                                <View className='flex-row items-center'>
                                                    <Text className={`font-bold ${selectedQuality === quality.quality ? 'text-blue-400' : 'text-white'}`}>
                                                        {quality.quality}
                                                    </Text>
                                                </View>
                                                <Text className={`text-xs mt-1 ${selectedQuality === quality.quality ? 'text-blue-300' : 'text-gray-400'}`}>
                                                    {quality.extension.toUpperCase()}
                                                    {quality.filesize && ` • ${formatFileSize(quality.filesize)}`}
                                                </Text>
                                                {!quality.has_audio && (
                                                    <Text className='text-xs text-amber-400 mt-1'>
                                                        Video Only
                                                    </Text>
                                                )}
                                            </TouchableOpacity>
                                        ))}
                                    </View>
                                </View>
                            )}

                            {data.description && (
                                <View className='mt-4 bg-zinc-800/30 rounded-2xl p-4'>
                                    <Text className='text-white font-semibold mb-2'>
                                        Description
                                    </Text>
                                    <Text
                                        className='text-gray-400 text-sm leading-5'
                                        numberOfLines={4}
                                    >
                                        {data.description.length > 400
                                            ? data.description.substring(0, 400) + '...'
                                            : data.description
                                        }
                                    </Text>
                                </View>
                            )}

                            {data.tags && data.tags.length > 0 && (
                                <View className='mt-4 mb-14'>
                                    <Text className='text-white font-semibold mb-2'>
                                        Tags
                                    </Text>
                                    <View className='flex-row flex-wrap'>
                                        {data.tags.slice(0, 8).map((tag, index) => (
                                            <View
                                                key={index}
                                                className='bg-pink-500/20 px-3 py-1 rounded-full mr-2 mb-2'
                                            >
                                                <Text className='text-pink-400 text-xs'>
                                                    #{tag}
                                                </Text>
                                            </View>
                                        ))}
                                    </View>
                                </View>
                            )}
                        </View>
                    ) : (
                        <View className='flex-1 items-center justify-center py-20'>
                            <Icon name="youtube" color='#FF0000' size={80} />
                            <Text className='text-white text-xl font-bold mt-4 text-center'>
                                YouTube Video Downloader
                            </Text>
                            <Text className='text-gray-400 text-center mt-2 px-8'>
                                Paste a YouTube link above to get started and download your favorite videos
                            </Text>
                        </View>
                    )}
                </ScrollView>

                {
                    active?.length > 0 && (
                        <View className='w-full absolute bottom-0'>
                            {loading ? (
                                <View className='w-full h-14 rounded-2xl flex items-center justify-center bg-gray-400'>
                                    <ActivityIndicator color="white" size="small" />
                                </View>
                            ) : data ? (
                                selectedQuality ? (
                                    <TouchableOpacity
                                        activeOpacity={0.9}
                                        onPress={getInfo}
                                        disabled={downLoading}
                                        className='w-full h-14 bg-green-500 rounded-2xl flex-row items-center justify-center'
                                    >
                                        {downLoading ? (
                                            <ActivityIndicator color="white" size="small" />
                                        ) : (
                                            <>
                                                <Icon name="download" color="white" size={20} />
                                                <Text className='text-white font-bold text-lg ml-2'>Download</Text>
                                            </>
                                        )}
                                    </TouchableOpacity>
                                ) : (
                                    <TouchableOpacity
                                        activeOpacity={0.9}
                                        className='w-full h-14 rounded-2xl flex-row items-center justify-center bg-green-400'
                                    >
                                        <Icon name="download" color="white" size={20} />
                                        <Text className='text-white font-bold text-lg ml-2'>Select Quality</Text>
                                    </TouchableOpacity>
                                )
                            ) : (
                                <TouchableOpacity
                                    activeOpacity={0.9}
                                    onPress={getInfo}
                                    className='w-full h-14 rounded-2xl flex-row items-center justify-center bg-red-500'
                                >
                                    <Icon name="play" color="white" size={20} />
                                    <Text className='text-white font-bold text-lg ml-2'>Get Video Info</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    )
                }
            </View>
        </MainWraper>
    )
}

export default YoutubeScreen