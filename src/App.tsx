import styled from "styled-components";
import { useEffect, useState } from "react";
import type { Pokemon } from "./interfaces/Pokemon.ts";
import PokemonCard from "./components/PokemonCard.tsx";

const AppWrapper = styled.div`
    width: 90vw;
    margin: auto;
    border: 5px solid #ffcb05;
    padding-bottom: 20px;
`;

export default function App() {

    const [data, setData] = useState<Pokemon[]>([]);

    useEffect(() => {

        async function fetchData(): Promise<void> {

            const listResponse = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
            const listJson: { results: { name: string; url: string }[] } = await listResponse.json();

            const detailedPokemon: Pokemon[] = [];

            for (let i = 0; i < listJson.results.length; i++) {
                const detailResponse = await fetch(listJson.results[i].url);
                const detail = await detailResponse.json();

                detailedPokemon.push({
                    id:     detail.id,
                    name:   detail.name,
                    sprite: detail.sprites.front_default,
                    type:   detail.types[0].type.name,
                    hp:     detail.stats[0].base_stat,
                    height: detail.height,
                    weight: detail.weight,
                });
            }

            setData(detailedPokemon);
        }

        fetchData()
            .then(() => console.log("Data fetched successfully"))
            .catch((e: Error) => console.log("There was an error: " + e));

    }, [data.length]);

    return (
        <AppWrapper>
            <h1>Pokédex</h1>
            <PokemonCard data={data} />
        </AppWrapper>
    );
}