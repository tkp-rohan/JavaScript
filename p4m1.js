// Control Flow


const temp = 1;
if(temp>30){
    console.log("Hot!");
}else if(temp>20 && temp<=30) {
    console.log("Warm!");
}else if(temp>15 && temp<=20){
    console.log("Cool!");
}else{
    console.log("Cold!");
}

const month = "mar";
switch(month){
    case "jan": 
        console.log("Jan");
        break;

    case "feb": 
        console.log("Feb");
        break;

    case "mar": 
        console.log("March");
        break;

}

 