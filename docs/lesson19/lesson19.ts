type haType = number | string | boolean | object;
function addNumberOrString(a:haType,b:haType){
    if(typeof a ==='number' && typeof b ==='number'){
        return a + b;
    }
    if(typeof a ==='string' && typeof b ==='string'){
        return a.concat(b);
    }
    throw new Error ("Haha thang ngu nay")
}

console.log(addNumberOrString(123,234546576))