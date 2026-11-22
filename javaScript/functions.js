function pen(){
    return "hello"
}

function pencil(eraser){
    return eraser();
}

console.log(pencil(pen));