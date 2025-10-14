import { View, Text, TouchableOpacity, Platform } from 'react-native';
import React, { useCallback } from 'react';
import MainWraper from '../../layout/wraper/MainWraper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animation from '../../layout/animation/Animation';
import AnimationConst from '../../constant/animation/AnimationConst';
import {
    check,
    request,
    PERMISSIONS,
    RESULTS,
    openSettings,
} from 'react-native-permissions';
import { useFocusEffect } from '@react-navigation/native';
import { userContext } from '../../utils/context/ContextProvider';

const PermissionScreen = () => {
    const { reloader, setRealoder } = userContext()
    const { top } = useSafeAreaInsets();

    const checkAndRequestPermission = async () => {
        if (Platform.OS !== 'android') return;

        let readPermission, writePermission;

        if (Platform.Version >= 33) {
            readPermission = await check(PERMISSIONS.ANDROID.READ_MEDIA_VIDEO);
            if (readPermission === RESULTS.DENIED) {
                readPermission = await request(PERMISSIONS.ANDROID.READ_MEDIA_VIDEO);
            }
        } else {
            readPermission = await check(PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE);
            writePermission = await check(PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE);

            if (readPermission === RESULTS.DENIED) {
                readPermission = await request(PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE);
            }
            if (writePermission === RESULTS.DENIED) {
                writePermission = await request(PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE);
            }
        }

        if (readPermission === RESULTS.BLOCKED || writePermission === RESULTS.BLOCKED) {
            openSettings();
            return false;
        }

        if (
            readPermission === RESULTS.GRANTED &&
            (Platform.Version >= 33 || writePermission === RESULTS.GRANTED)
        ) {
            setRealoder(!reloader)
            return true;
        }

        return false;
    };

    useFocusEffect(
        useCallback(() => {
            const verifyPermission = async () => {
                const granted = await checkAndRequestPermission();
                if (granted) {
                    setRealoder(!reloader)
                }
            };
            verifyPermission();
        }, [])
    );

    return (
        <MainWraper>
            <View
                className="flex-1 flex items-center justify-center gap-10"
                style={{ paddingTop: top }}
            >
                <Animation
                    height={300}
                    width={300}
                    path={AnimationConst.Permission.FirstAni}
                />
                <View className="flex gap-5">
                    <Text className="text-xl text-white font-semibold text-center px-4">
                        We need your permission to create folders and download videos.
                    </Text>
                    <Text className="text-white/50 text-center px-4">
                        Click <Text className="text-sm text-white/60 ">"Allow"</Text> on the
                        next screen to give the app access to your storage, so it can save
                        videos directly to your device.
                    </Text>
                </View>
                <TouchableOpacity
                    onPress={() => checkAndRequestPermission()}
                    activeOpacity={0.8}
                    className="w-full h-14 bg-[#44ED9D] rounded-full flex items-center justify-center"
                >
                    <Text className="tracking-widest font-bold">CONTINUE</Text>
                </TouchableOpacity>
            </View>
        </MainWraper>
    );
};

export default PermissionScreen;
