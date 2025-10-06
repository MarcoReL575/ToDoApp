import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { XCircleIcon } from '@heroicons/react/24/outline'
import { useNotasStore } from '../store/useNotasStore'
import { useState } from 'react'
import type { NotaInput } from '../utils'

export default function EditarNotaModal() {
  
    const abrirModal = useNotasStore((state)=> state.modal)
    const cerrarModal = useNotasStore((state)=> state.cerrarModal)
    const notaSeleccionada = useNotasStore((state)=> state.notaSeleccionada)
    const actualizarNota = useNotasStore((state)=> state.actualizarNota)

    const [nuevaNota, setNuevaNota] = useState<NotaInput>({
        titulo: '',
        descripcion: ''
    })

    const handleChange = ( e: React.ChangeEvent<HTMLInputElement>)=> {
        setNuevaNota({
            ...nuevaNota,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>)=> {
        e.preventDefault()
        actualizarNota(notaSeleccionada.id, nuevaNota)
    }

  return (
    <>
      <Dialog open={abrirModal} onClose={cerrarModal} className="relative z-50">
        <div className="fixed inset-0 flex w-screen items-center justify-center p-4 bg-black/45">
          <DialogPanel className="max-w-xl w-lg space-y-4 border bg-white p-4 rounded-lg">
            <div className='flex justify-end'>
                <button 
                    onClick={()=> cerrarModal()}
                    className='cursor-pointer'
                >
                    <XCircleIcon className='size-8 text-red-500 hover:scale-110' />
                </button>
            </div>
            <DialogTitle className="font-bold text-2xl text-center">Actualizar Nota</DialogTitle>
            <form 
                className=" space-y-4 flex flex-col mx-auto px-10"
                onSubmit={handleSubmit}
            >
                <div className="flex flex-col space-y-2">
                    <label>Título de nota: </label>
                    <input 
                        type="text" 
                        id="titulo"
                        name="titulo"
                        placeholder="Hacer ejercicio, Lista de compras"
                        className="border p-2 rounded text-sm"
                        defaultValue={notaSeleccionada.titulo}
                        onChange={handleChange}
                    />
                </div>
                <div className="flex flex-col space-y-2">
                    <label>Contenido de nota: </label>
                    <input 
                        type="text" 
                        id="descripcion"
                        name="descripcion"
                        placeholder="Correr por 15 min, Comprar huevo, carne.."
                        className="border p-2 rounded text-sm"
                        defaultValue={notaSeleccionada.descripcion}
                        onChange={handleChange}
                    />
                </div>
                <div className="flex items-center justify-center mt-5">
                    <input 
                        type="submit"
                        value='Editar nota'
                        className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-20 py-2 rounded-lg" 
                    />
                </div>
            </form>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  )
}