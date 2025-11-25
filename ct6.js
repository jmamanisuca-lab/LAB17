function agendarCita(hora){
    try{
        if(hora<24&&hora>0)
            console.log("CITA AGENDADA:"+hora)
        else
            hora=null;
            console.log(hora.nombre)
            throw new Fail("ERROR EN HORA:")
            throw {
                name:"ERROR DE HORARIO",
                message:"EL HORARIO INGRESADO NO EXISTE",
                code:1001.
            }         
    }catch(e){
           console.log("ERROR EN EL INGRESO DE LA HORA")
           console.log(e.name);
    }
}
function corroborarCita(hora){
    try{
        console.log("Cita Programda para:"+ agendarCita(hora))
    }catch(e){
       console.log("UPSS AL FALLO..." , e.message)
    }finally{
        console.log("OCURRIO UN PROBLEMA ...")
    }
}
let cita;
cita=prompt("Introduzca la hora en la que desea la cita:")
agendarCita(cita)
corroborarCita(cita)