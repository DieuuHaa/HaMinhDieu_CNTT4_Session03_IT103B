console.log("Hello");

//vòng lặp biết trước số lần lặp
// for (biến khởi tạo; đkien; cập nhật biến khởi tạo )
for(let i=0 ;i<10 ; i++ ){
    console.log(`Hello lần thứ ${i}`);
}

//vòng lặp không biết trc số lần lặp
//white và do.. white
//while
let number = 0;
white (number <=10){
    if (number % 2 == 0){
        console.log(`${number} là số chẵn`);
    }
    number++;
}

let pass;
let count=0; //biến đếm
white (pass == "123"){
    pass= prompt ("Nhập mật khẩu của bạn ");
    console.log("Bạn đã nhập mk sai");
    count++;
    if(count ==3){
        break;
    }
}
if(count == 3){
    console.log("het cuu");
} else{
    console.log("B đã nhập mật khẩu đúng");
}

//do white 

do{

} white (count == 3);

let result = "";
for (let khu = 0; khu < 3; khu++){
    for (let ke=0; ke<5;ke++){
        result="";
        if((khu = 2 && ke==3)){
           // console.log(`Có dieuha cute-)`);
           // break;
           result = "Co dieuha";
        }
        console.log(`Khu: ${khu} - Ke: ${ke}`);
        
    }
}

let demo_number = 0;
for (let demo_number = 0; demo_number <10 ; demo_number++){
    console.log("");
    
}