function validarEdad(ed){
  try{  
       if(ed>=18)
        console.log("EDAD VALIDA")
       else if(ed<0)
        console.log("EDAD:"+eda*ed)
     }catch(e){
        if( e instanceof SyntaxError){
            console.log("SyntaxError : ed INVALIDA")
            console.log("Mensaje:",e.message)
        } else if(e instanceof TypeError){
            console.log( "TypreError : El dato no es el requerido")
            console.log("Mensaje:",e.message)
        }else {
            console.log("ERROR GENERAL")
            console.log("Mensaje:" , e.message)
        }
     }
}
 let edad;
edad=prompt("INGRESE LA EDAD:")
validarEdad(edad);
              