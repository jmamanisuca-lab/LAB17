function cargarMensaje(callback){    
console.log("INICIANDO")

    setTimeout (()=>{
      console.log("CARGANDO MENSAJE")
      },1000)
}
cargarMensaje(resultado =>{
    console.log("CALLBACK RECIBIDO:",resultado)
})

