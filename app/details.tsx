import { Stack, useLocalSearchParams } from "expo-router";
import { useEffect } from "react";
import { ScrollView, StyleSheet } from "react-native";

export default function Index() {

    const params = useLocalSearchParams()

    useEffect(() => { }, [])

    async function fetchPokemonByName(name: string) {
        try {

        } catch (error) {
            console.log(error)
        }
    }

    return (
        <>
            <Stack.Screen options={{ title: params.name as string }} />
            <ScrollView
                contentContainerStyle={{
                    gap: 16,
                    padding: 16
                }}
            ></ScrollView >
        </>
    );
}

const styles = StyleSheet.create({})
