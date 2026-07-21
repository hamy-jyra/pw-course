const myHeight = 170;

if(myHeight > 100){
    let max = myHeight % 100;
    let min = max * 8 / 10;
    let ideal = max * 9 / 10;
    console.log(ideal, max, min);
}
else{
    console.log("Chiều cao của bạn không hợp lệ.");
}