import { create } from 'zustand'
import { v4 as uuidv4 } from 'uuid';
import { devtools, persist } from 'zustand/middleware'
import type { Nota, NotaInput } from '../utils'
import { toast } from 'react-toastify';

interface NotaState {
  listaNotas: Nota[]
  modal: Boolean
  notaSeleccionada: Nota
}

type Action = {
    agregarNota: (nota: NotaInput)=> void
    cerrarModal: ()=> void
    seleccionarNota: (nota: Nota) => void
    actualizarNota: (notaId: Nota['id'], nota: NotaInput) => void
    eliminarNota: (notaId: Nota['id']) => void
    cambiarStatus: (nota: Nota) => void
}

const crearNota = (nota: NotaInput) : Nota => {
    return {...nota, id: uuidv4(), status:false}
}

export const useNotasStore = create<NotaState & Action>()(
    devtools(persist((set) => ({
        listaNotas: [],
        notaSeleccionada: {} as Nota,
        modal: false,
        agregarNota: (nota)=> {
            const nuevaNota = crearNota(nota)
            toast.success('Nota creada Correctamente')
            set((state)=> ({
                listaNotas: [...state.listaNotas, nuevaNota],
                
            })
        )},
        cerrarModal: ()=> {
            set({
                modal: false
            })
        },
        seleccionarNota: (nota) => {
            set({
                modal: true,
                notaSeleccionada: nota
            })
        },
        actualizarNota: (notaId, nota) => {
            toast.success('Nota Actualizada')
            set((state)=> ({
                listaNotas: state.listaNotas.map(notaGuardada => notaGuardada.id === notaId ? {
                    ...notaGuardada,
                    titulo: nota.titulo,
                    descripcion: nota.descripcion
                }: notaGuardada),
                modal: false
            })
        )},
        eliminarNota: (notaId) => {
            toast.success('Nota Eliminada')
            set((state) => ({
                listaNotas: state.listaNotas.filter(nota => nota.id !== notaId)
            }))
        },
        cambiarStatus: (nota) => {
            toast.success('Nota Actualizada')
            set((state)=> ({
                listaNotas: state.listaNotas.map(notaGuardada => notaGuardada.id === nota.id ? {
                    ...notaGuardada,
                    status: !nota.status
                }: notaGuardada)
            })
        )}
    }),
      { name: 'listaNotas' },
    ),
  ),
)
