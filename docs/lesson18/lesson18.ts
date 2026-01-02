function addNumberOrString(a:number | string | boolean,b:number | string){
    if(typeof a ==='number' && typeof b ==='number'){
        return a + b;
    }
    if(typeof a ==='string' && typeof b ==='string'){
        return a.concat(b);
    }
    throw new Error ("Haha thang ngu nay")
}

console.log(addNumberOrString(123,234546576))