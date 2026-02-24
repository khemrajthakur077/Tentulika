import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const ProductInfo = () => {
    const { id } = useParams();
    const navigate = useNavigate();   // ✅ yaha
    const [product, setProduct] = useState(null);

    useEffect(() => {
        fetch(`https://api-1-ov0d.onrender.com/products/${id}`)
            .then(res => res.json())
            .then(data => setProduct(data));
    }, [id]);

    if (!product) return <p>Loading...</p>;

    return (
        <>
            <div className="max-w-5xl mx-auto p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

                    <button
                        onClick={() => navigate("/")}
                        className="w-fit px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 transition"
                    >
                        ← Back
                    </button>

                    <h1 className="text-xl sm:text-2xl font-semibold text-center sm:text-right">
                        Product Information
                    </h1>

                </div>
            </div>


            <div className="max-w-5xl mx-auto py-10 px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">

                    {/* LEFT SIDE – Image */}
                    <div className="flex justify-center">
                        <img
                            src={product.image}
                            alt={product.cardtitle}
                            className="w-full max-w-md rounded-lg shadow"
                        />
                    </div>


                    <div>
                        <h2 className="text-3xl font-bold">{product.cardtitle}</h2>

                        <p className="mt-4 text-gray-700 leading-relaxed">
                            {product.description}
                        </p>

                        <p className="mt-6 font-semibold text-2xl text-orange-600">
                            ₹{product.price}
                        </p>

                        <button
                            className="mt-8 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition"
                        >
                            Buy Now
                        </button>
                    </div>

                </div>
            </div>

        </>
    );
};

export default ProductInfo;
