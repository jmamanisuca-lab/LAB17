function procesarLista(n,callback){
 let pend=n.length;
 n.forEach(numero => {
    const cont=Math.floor(Math.random()*1000)+500;
    setTimeout(()=>{
        console.log("PROCESANDO:"+numero)
        pend --;
        if(pend===0){
            callback("PROCESO COMPLETADO.")
        }
    },cont)
 });
}
let num=[2,14,12,14,5,8]
procesarLista(num,(resultado)=>{
    console.log("COMPLETADO.")
})
 