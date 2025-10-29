let display=document.getElementById('display');





function oppendvalue(value){
    // alert("heelo");
    display.value+=value;
}

    

function cleardisplay(){
    display.value="";
}


function CalculatorResult(){
    try{
        display.value=eval(display.value);
       
        

    }catch{
        display.value="ERROR"

    }
}