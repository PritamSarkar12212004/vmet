import React, { Fragment, useEffect, useState } from 'react'
import { ActivityIndicator, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import useStoragePermission from '../hooks/function/permission/usePermissionChaker';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import PermissionScreen from '../screen/worker/PermissionScreen';
import MainWraper from '../layout/wraper/MainWraper';
import { userContext } from '../utils/context/ContextProvider';
import createMainFolder from '../hooks/function/manager/createMainFolder';
const Stack = createNativeStackNavigator();

const WorkerRoutes = ({ children }: any) => {
    const [status, setStatus] = useState<any>(null)
    const { reloader } = userContext()
    const insets = useSafeAreaInsets();
    useEffect(() => {
        createMainFolder()
        const check = async () => {
            const data = await useStoragePermission()
            setStatus(data)
        }
        check()
    }, [reloader])
    if (status == null) {
        return <MainWraper>
            <View className='flex-1 flex items-center justify-center'>
                <ActivityIndicator color={"white"} size={"large"} />
            </View>
        </MainWraper>
    } else if (status == false) {
        return <Fragment>
            <Stack.Navigator screenOptions={{ headerShown: false, animation: 'ios_from_right' }} initialRouteName='PermissionScreen' >
                <Stack.Screen name='PermissionScreen' component={PermissionScreen} />
            </Stack.Navigator>
        </Fragment>
    }

    return (
        <View style={{ paddingTop: insets.top, flex: 1 }}>
            {
                children
            }
        </View>
    )

}

export default WorkerRoutes