/* counter */
var num1 = document.getElementById("count1");
var num2 = document.getElementById("count2");
var num3 = document.getElementById("count3");
var num4 = document.getElementById("count4");

function animatedcounter(element , start , end , duration) {
    var range = end - start ;
    var current = start;
    var increment = 0 ;
    if(end > start){
        increment =1 ;

    }
    var timer = setInterval(function(){
        current += increment;
        element.textContent = current ;
        if(current == end){
            clearInterval(timer);
        }

    } , duration);
}

animatedcounter(num1 , 0 , 850 , 50);
animatedcounter(num2 , 0 , 230 , 90);
animatedcounter(num3 , 1450 , 9450 , 0.1);
animatedcounter(num4 , 0 , 750 , 70);