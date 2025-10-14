import React, { useRef, useState } from 'react';
import { View, StyleSheet, ActivityIndicator, TouchableOpacity, StatusBar } from 'react-native';
import Video from 'react-native-video';
import Icon from '../../global/icon/Icon';

const VideoPlayear = ({ streamUrl }) => {
    const videoRef = useRef(null);
    const [paused, setPaused] = useState(false);
    const [loading, setLoading] = useState(true);
    const [fullscreen, setFullscreen] = useState(false);

    const togglePlayPause = () => setPaused(!paused);

    const toggleFullscreen = () => {
        if (fullscreen) {
        } else {
        }
        setFullscreen(!fullscreen);
    };

    return (
        <View style={styles.container}>
            <StatusBar hidden={fullscreen} />

            {loading && (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#00f" />
                </View>
            )}

            <TouchableOpacity
                activeOpacity={0.9}
                onPress={togglePlayPause}
                style={styles.videoContainer}
            >
                <Video
                    ref={videoRef}
                    source={{ uri: streamUrl }}
                    style={fullscreen ? styles.fullscreenVideo : styles.video}
                    resizeMode="contain"
                    controls
                    paused={paused}
                    onLoadStart={() => setLoading(true)}
                    onLoad={() => setLoading(false)}
                    onError={(e) => console.log('Video Error:', e)}
                    onBuffer={() => console.log('Buffering...')}
                    ignoreSilentSwitch="ignore"
                />
            </TouchableOpacity>

            <View style={styles.controls}>
                <TouchableOpacity onPress={togglePlayPause}>
                    <Icon name={paused ? 'play-arrow' : 'pause'} size={30} color="#fff" />
                </TouchableOpacity>

                <TouchableOpacity onPress={toggleFullscreen}>
                    <Icon name={fullscreen ? 'fullscreen-exit' : 'fullscreen'} size={28} color="#fff" />
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
        justifyContent: 'center',
    },
    videoContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    video: {
        width: '100%',
        height: 250,
        backgroundColor: '#000',
    },
    fullscreenVideo: {
        width: '100%',
        height: '100%',
        backgroundColor: '#000',
    },
    controls: {
        position: 'absolute',
        bottom: 20,
        left: 20,
        right: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    loadingContainer: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#000',
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default VideoPlayear;
