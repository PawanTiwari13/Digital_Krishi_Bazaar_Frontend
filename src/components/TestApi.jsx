import { useEffect, useState } from "react"
import api from "../services/api"

function TestApi() {

  const [products, setProducts] = useState([])

  useEffect(() => {
    api.get("/products")  // ✅ removed /api prefix
      .then(res => setProducts(res.data))
      .catch(err => console.error(err))
  }, [])

  return (
    <div>
      <h2>Products</h2>
      {products.map(product => (
        <div key={product.productId}>
          <h3>{product.productName}</h3>
          <p>{product.price} ₹</p>
          <p>{product.originPlace}</p>
        </div>
      ))}
    </div>
  )
}

export default TestApi