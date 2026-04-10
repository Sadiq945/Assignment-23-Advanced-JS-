function readFile(callback){
    setTimeout(() => {
        const data = "This is file content."
        callback(data)
    },1500)
}

readFile((data)=>{
    console.log("File Read:",data)
})