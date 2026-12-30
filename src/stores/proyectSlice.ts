import type { StateCreator } from "zustand"; 

export type ProyectSliceType = {
    fetchProyects :() => Promise<void>
}

export const createProyectSLice : StateCreator<ProyectSliceType> = () =>({
    fetchProyects: async () => {
    }
})