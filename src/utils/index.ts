export type Nota = {
    id: string
    titulo: string
    descripcion: string
    status: boolean
}

export type NotaInput = Pick<Nota, 'titulo'|'descripcion'>
