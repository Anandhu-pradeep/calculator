function a(){document.getElementById("show").value+=1;}
function b(){document.getElementById("show").value+=2;}
function c(){document.getElementById("show").value+=3;}
function d(){document.getElementById("show").value+=4;}
function e(){document.getElementById("show").value+=5;}
function f(){document.getElementById("show").value+=6;}
function g(){document.getElementById("show").value+=7;}
function h(){document.getElementById("show").value+=8;}
function i(){document.getElementById("show").value+=9;}
function j(){document.getElementById("show").value+=0;}
function div(){document.getElementById("show").value+='/';}
function add(){document.getElementById("show").value+='+';}
function sub(){document.getElementById("show").value+='-';}
function mul(){document.getElementById("show").value+='*';}

function result(){
    try{
        let value=document.getElementById('show').value;
        let res=eval(value);
        document.getElementById("outputm").value=res;
    }catch{
        document.getElementById("show").value="error";
    }
}

function reset(){
    document.getElementById("show").value="";
    document.getElementById("outputm").value="";
}