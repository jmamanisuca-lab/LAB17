try{
    let x=null
    console.log(x.nombre)
}catch(e){
    if(e instanceof TypeError){
        console.log( "TypreError : El dato no es el requerido")
        console.log("Mensaje:",e.message)
    }else if( e instanceof SyntaxError){
        console.log("SyntaxError : PROCESO INVALIDADO")
            console.log("Mensaje:",e.message)
    }
}

            
        
