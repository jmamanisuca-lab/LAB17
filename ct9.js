function dividirAsync(a,b,callback){
    setTimeout(()=>{
        if(b==0){
            callback(new Error("No se puede dividir entre 0"),null)
        }else{
            callback(null,a/b)
        }
    },1500)
}
dividirAsync(10, 2, (err, resultado) => {
  if (err) {
    console.error("Error:", err.message)
  } else {
    console.log("Resultado:", resultado)
  }
})