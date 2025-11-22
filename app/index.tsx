import axios from 'axios';
import { useEffect, useState } from "react";
import { Image, ScrollView, Text, View } from "react-native";

interface Pokemon {
    name: string;
    image: string;
    imageBack: string;
}

export default function Index() {

    const [pokemons, setPokemons] = useState<Pokemon[]>([])

    useEffect(() => {
        fetchPokemons()
    }, [])

    async function fetchPokemons() {
        try {
            const response = await
                axios.get('https://pokeapi.co/api/v2/pokemon/?limit=10')

            const detailedPokemons = await Promise.all(
                response.data.results.map(async (pokemon: any) => {
                    const res = await axios.get(pokemon.url)
                    return {

                        name: pokemon.name,
                        image: res.data.sprites.front_default,
                        imageBack: res.data.sprites.back_default
                    }
                })
            )

            setPokemons(detailedPokemons)
        } catch (error) {
            console.log(error)
        }
    }
    return (
        <ScrollView>
            {pokemons.map((pokemon) => (
                <View key={pokemon.name}>
                    <Text>{pokemon.name}</Text>

                    <View
                        style={{flexDirection: 'row'}}>
                        <Image
                            source={{ uri: pokemon.image }}
                            style={{ width: 150, height: 150 }}
                        />
                        <Image
                            source={{ uri: pokemon.imageBack }}
                            style={{ width: 150, height: 150 }}
                        />
                    </View>

                </View>
            ))}
        </ScrollView >
    );
}
