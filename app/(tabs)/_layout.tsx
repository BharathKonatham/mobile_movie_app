import {View, Text} from 'react-native'
import React from 'react'
import {Tabs} from "expo-router";
import MovieDetails from "@/app/movies/[id]";
import {ImageBackground} from "react-native";
import {images} from "@/constants/images";
import {Image} from "react-native"
import {icons} from "@/constants/icons";
import type {BottomTabNavigationOptions} from "@react-navigation/bottom-tabs";

const TabIcon = ({screen, Title, focused}) => {

    if (focused) {
        return (
            <>
                <ImageBackground source={images.highlight}
                                 className="flex flex-row w-full flex-1 min-w-[112px] min-h-16 mt-4 justify-center items-center rounded-full overflow-hidden">
                    <Image
                        source={icons[screen]}
                        tintColor="#151312"
                        className="size-5"
                    />
                    <Text className="text-secondary text-base font-semibold ml-1">{Title}</Text>
                </ImageBackground>
            </>
        )
    }
    return (<>
            <View className="size-full justify-center items-center mt-4 rounded-full">
                <Image source={icons[screen]} tintColor="#a8b5db" className="size-5"/>
            </View>
        </>

    )
}

const _Layout = () => {
    return (
        <Tabs screenOptions={{
            tabBarShowLabel: false,
            tabBarItemStyle: {
                width: '100%',
                height: '100%',
                justifyContent: 'center',
                alignItems: 'center',
            },
            tabBarStyle: {
                backgroundColor: '#0f0d23',
                borderRadius: 50,
                marginHorizontal: 20,
                marginBottom: 36,
                height: 52,
                position: 'absolute',
                borderWidth: 1,
                borderColor: '#0f0d23',
            }
        }

        }>
            <Tabs.Screen name="index" options={{
                headerShown: false,
                title: 'Home',
                tabBarIcon: ({focused}) => (
                    <TabIcon screen="home" Title="Home" focused={focused}/>
                )
            }satisfies BottomTabNavigationOptions}/>
            <Tabs.Screen name='saved' options={{
                headerShown: false, title: 'Saved',
                tabBarIcon: ({focused}) => (
                    <TabIcon screen="save" Title="Saved" focused={focused}/>
                )
            }}/>
            <Tabs.Screen name='profile' options={{
                headerShown: false, title: 'Profile',
                tabBarIcon: ({focused}) => (
                    <TabIcon screen="person" Title="Profile" focused={focused}/>
                )
            }}/>
            <Tabs.Screen name='search' options={{
                headerShown: false, title: 'Search',
                tabBarIcon: ({focused}) => (
                    <TabIcon screen="search" Title="Search" focused={focused}/>
                )
            }}/>

        </Tabs>
    )
}
export default _Layout
