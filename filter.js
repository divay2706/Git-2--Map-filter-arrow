const arr = [ 2,4,5,6,7,9,10] ;
const newarr = [] ;
function filterlogic(a){
    if( a % 2 == 0 ) {
      newarr.push(arr[a]);
    return newarr ;
    }
}
const ans = arr.filter(filterlogic) ;
console.log(ans) ;
