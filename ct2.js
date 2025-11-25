try{
    let text="{Apellido:'PEREZ'}"
    let correct= JSON.parse(text)
    console.log("APEllido",correct)
    throw new Error("FALLO LA CONVERSION.....");
    
    
}catch(e){
    console.log(e.name);
    console.log(e.message);
}