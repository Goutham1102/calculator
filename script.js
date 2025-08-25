//to display a number
function displayNumber(num){
    Result.value+=num
}
function clearText(){
    Result.value=''
}
function lastDigit(){
    Result.value=Result.value.slice(0,-1);
}
function calculation(){
    Result.value=eval(Result.value)
}