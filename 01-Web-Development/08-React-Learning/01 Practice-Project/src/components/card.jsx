

function Card(props) {
    return <div className="flex flex-col border border-gray-300 p-4 rounded-xl w-80">

        <div className="relative">
            <img src={props.image} alt={props.name} className="rounded-xl w-full h-56 object-cover" />
            {props.inStock === false ? (
                <span className="absolute top-3 right-3 bg-red-700 text-white px-3 py-1 rounded-2xl">
                    Out of Stock
                </span>
            ) : props.discount ? (
                <span className="absolute top-3 right-3 bg-red-700 text-white px-3 py-1 rounded-2xl">{props.discount}% OFF</span>
            ) : null}
        </div>

        <div className="flex flex-col flex-1 gap-4 justify-between mt-4 py-4 px-2">
            <div>
                <h2 className="text-base font-semibold text-slate-800 line-clamp-1">{props.name}</h2>
                {props.inStock === true ? (
                    <div className="flex items-center gap-4 space-y-2">
                        <p className="text-lg font-bold text-slate-900 ">Price: Rs. {props.price.toLocaleString()}</p>
                        <span className="bg-green-200 px-3 py-1 rounded-2xl text-green-700 inline-flex items-center justify-center">In Stock</span>
                    </div>
                ) : null}
            </div>
            {props.inStock === true ? (
                <button
                    onClick={props.onAddToCart}
                    className="bg-black text-white w-full p-2 rounded cursor-pointer">
                    Add to cart
                </button>
            ) : (
                <button className="bg-gray-400 text-white w-full p-2 rounded mt-2 cursor-not-allowed">
                    Out of Stock
                </button>
            )}
        </div>
    </div>
}

export { Card }