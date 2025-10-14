import React, { useEffect } from 'react'
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import usePermissionChaker from '../hooks/function/permission/usePermissionChaker';

const WorkerRoutes = ({ children }: any) => {
    useEffect(() => {
        usePermissionChaker()
    }, [])
    const insets = useSafeAreaInsets();
    return (
        <View style={{ paddingTop: insets.top, flex: 1 }}>
            {
                children
            }
        </View>
    )
}

export default WorkerRoutes