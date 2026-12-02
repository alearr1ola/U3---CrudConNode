import { Router } from "express";

const TareasRouter = Router();

let tareas = [
    {
        id: 1,
        titulo: "tarea 1",
        completada: false
    }
]

// Contador para los ids de las nuevas tareas
// Solo aumenta, asi nunca se repite un id aunque se elimine una tarea
let siguienteId = 2;

TareasRouter.get("/", (req, res)=>{
    // res
    // status para modificar el status de la respuesta
    // json para enviar informacion en el body de la respuesta
    res.status(200).json(tareas)

});

// Consultar una tarea por id
TareasRouter.get("/:id", (req, res)=>{
    const id = req.params.id;

    const tarea = tareas.find(tarea => tarea.id === parseInt(id))

    if(!tarea){
        return res.status(404).json({error: "Tarea no encontrada"})
    }

    res.status(200).json(tarea)
});

// Registrar una tarea
TareasRouter.post("/", (req, res)=>{
    const { titulo } = req.body;

    if(!titulo){
        return res.status(400).json({error: "El titulo es obligatorio"})
    }

    // completada siempre empieza en false
    const nuevaTarea = {
        id: siguienteId,
        titulo: titulo,
        completada: false
    }

    // aumentar el contador para la siguiente tarea
    siguienteId++;

    tareas.push(nuevaTarea);

    res.status(201).json(nuevaTarea)
});

TareasRouter.patch("/:id", (req, res)=>{
    // obtener el id de la ruta
    const id = req.params.id;

    // obtener informacion del body
    const { titulo, completada} = req.body;

    if(titulo === undefined && titulo.trim() === ""){
        return res.status(400).json({error: "El titulo es obligatorio"})
    }
    if(completada == undefined){
        return res.status(400)
        .json({error: "Completada es un dato obligatorio"})
    }
    if(id === undefined){
        return res.status(400).json({error: "Id es un dato obligatorio"})
    }

    // LOGICA
    // find
    const tarea = tareas.find(tarea => tarea.id === parseInt(id))

    if(!tarea){
        return res.status(400).json({error: "Tarea no encontrada"})
    }

    // actualizar tarea
    tarea.titulo = titulo;
    tarea.completada = completada;

    // mandar respuesta
    res.json({message: "Tarea actualizada correctamente"})
});

// Eliminar una tarea
TareasRouter.delete("/:id", (req, res)=>{
    const id = req.params.id;

    const tarea = tareas.find(tarea => tarea.id === parseInt(id))

    if(!tarea){
        return res.status(404).json({error: "Tarea no encontrada"})
    }

    // filter deja todas las tareas excepto la que tiene ese id
    tareas = tareas.filter(tarea => tarea.id !== parseInt(id))

    res.json({message: "Tarea eliminada correctamente"})
});

export default TareasRouter;
