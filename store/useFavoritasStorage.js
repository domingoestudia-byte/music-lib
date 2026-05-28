import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useFavoritas = create(persist(
    set => ({
        favoritas: [],
        añadirFavorita: (idCancion) => set(state => ({
            favoritas: [...state.favoritas, idCancion]
        })),
        eliminarFavorita: (idCancion) => set(state => ({
            favoritas: state.favoritas.filter(f => f !== idCancion)
        }))
    }),
    {
        name: "favoritas-storage"
    }
))