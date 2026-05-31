let display=document.getElementById("display");

function appendvalue(val){
    display.value+=val;
}

function cleardisplay(){
    display.value="";
}

function calculate(){
    try{
        display.value=eval(display.value);
    }catch{
        display.value="Error";
    }
}