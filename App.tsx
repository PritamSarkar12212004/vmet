import "./global.css";
import { SafeAreaProvider } from 'react-native-safe-area-context';
import React, { Fragment } from 'react';
import 'react-native-gesture-handler';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import LinearGradient from 'react-native-linear-gradient';
import { StatusBar } from "react-native";
import MainRoutes from "./src/routes/MainRoutes";
import WorkerRoutes from "./src/routes/WorkerRoutes";
import { NavigationContainer } from "@react-navigation/native";
import { ContextProvider } from "./src/utils/context/ContextProvider";

const App = () => {
  return (
    <Fragment>
      <SafeAreaProvider>
        <StatusBar
          barStyle="light-content"
          backgroundColor="transparent"
          translucent
        />
        <LinearGradient colors={['#0f0c29', '#302b63', '#24243e']} style={{ flex: 1 }} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
          <GestureHandlerRootView style={{ flex: 1 }}>
            <NavigationContainer>
              <ContextProvider>
                <WorkerRoutes>
                  <MainRoutes />
                </WorkerRoutes>
              </ContextProvider>
            </NavigationContainer>
          </GestureHandlerRootView>
        </LinearGradient>
      </SafeAreaProvider>
    </Fragment>
  );
};;



export default App;
