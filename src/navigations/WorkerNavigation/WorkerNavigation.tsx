import { createNativeStackNavigator } from '@react-navigation/native-stack';
import PermissionScreen from '../../screen/worker/PermissionScreen';
const Stack = createNativeStackNavigator();


const WorkerNavigation = () => {
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'ios_from_right' }} initialRouteName='VideoPlayearScreen' >
        <Stack.Screen name='PermissionScreen' component={PermissionScreen} />
    </Stack.Navigator>
}

export default WorkerNavigation