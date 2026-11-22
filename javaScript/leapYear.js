let year = 2000

if (year % 400 == 0){
    console.log("Yes")
}
else if(year % 100 == 0){
    console.log("No")
}
else if(year % 4 == 0){
    console.log("Yes")
}
else{
    console.log("No")
}