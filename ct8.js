function cargarUsuario(callback){
console.log("USUARIO")
      this.usuario="Juan"
      this.ID="1"
      setTimeout(()=>{
        console.log("NOMBRE:ID",this.usuario+":"+this.ID)
      },850-1500)
}
cargarUsuario(resultado =>{
    console.log("PROCESADO:")
})