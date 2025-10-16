function Stock ({items:{ title,price,item }}){
   
return(
<div className="w-full container mx-auto rounded-xl flex justify-between items-center bg-zinc-700 text-sky-100">
<h1>{title}</h1>
<h1>price:${price} </h1>
<h1>item: {item}</h1>
<button className="btn btn-outline btn-primary btn-sm" onClick={item}>+</button>
<button className="btn btn-outline btn-warning btn-sm ">-</button>
<button className="btn btn-outline btn-primary btn-sm">del</button>
<h1>total:</h1>
</div>


);
}
export default Stock;

