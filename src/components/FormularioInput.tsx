import { useState } from "react"
import { useNotasStore } from "../store/useNotasStore"
import { toast } from "react-toastify"
import type { NotaInput } from "../utils"

const initialValues = {
    titulo: '',
    descripcion: ''
}

export default function FormularioInput() {

    const agregarNota = useNotasStore(state => state.agregarNota)
    
    const[nota, setNota] = useState<NotaInput>(initialValues)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>)=> {
        setNota({
            ...nota,
            [e.target.id]: e.target.value

        })
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>)=> {
        e.preventDefault()
        if(Object.values(nota).includes('')) {
            return toast.error('Todos los campos son obligatorios')
        
        }
        agregarNota(nota)
        setNota(initialValues)
    }

  return (
    <form 
        className="bg-white  rounded-lg shadow-lg w-lg p-10 space-y-4 flex flex-col mx-auto mt-10"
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
                onChange={handleChange}
                value={nota.titulo}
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
                onChange={handleChange}
                value={nota.descripcion}
            />
        </div>
        <div className="flex items-center justify-center mt-5">
            <input 
                type="submit"
                value='Crear nota'
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-20 py-2 rounded-lg" 
            />
        </div>
    </form>
  )
}
