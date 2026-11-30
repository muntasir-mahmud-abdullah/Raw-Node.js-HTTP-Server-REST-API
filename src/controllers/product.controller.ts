import { IncomingMessage, ServerResponse } from "http";
import { createProduct, productService } from "../services/product.service";
import { bodyParser } from "../utils/parseBody";
import { sendResponse } from "../utils/sendResponse";

const productController = async(req: IncomingMessage, res: ServerResponse) => {
  const urlparams = req.url?.split("/");
  const id =
    urlparams && urlparams[1] === "products" ? Number(urlparams[2]) : null;
  //get all products
  if (req.url === "/products" && req.method == "GET") {
    const products = productService();
    sendResponse(res,200,true,"Products retrieve successfully",products)
  }
  // get single product
  else if (req.method === "GET" && id !== null) {
    const product = productService().find(p => p.id === id);
    if(!product) {
      return sendResponse(res,404,false,"product not found")  
    }
    return sendResponse(res,200,true,"Product retrieve successfully",product)
  }
    // create product
  else if (req.url === '/products' && req.method === "POST") {
    const body = await bodyParser(req);
  
    const newProduct = {
      id: Date.now(),
      ...body
    }
    const products = productService();
    products.push(newProduct);
    createProduct(products);
    return sendResponse(res,201,true,"product created successfully",products)
  }

  // update product

    else if (req.method === "PATCH" && id !== null) {
    const products = productService()
    const body = await bodyParser(req);
    const index = products.findIndex(p => p.id === id);
    console.log(body)
    if(index < 0) {
        return sendResponse(res,404,false,"product not found")
    }
    products[index] = {
      ...products[index],
      ...body,
      id
    }
    createProduct(products);
    return sendResponse(res,201,true,"Product updated successfully",products)
  }

  // delete product
    else if (req.method === "DELETE" && id !== null) {
    const products = productService();
    const index = products.findIndex(p => p.id === id);
      if(index < 0) {
     return sendResponse(res,404,false,"product not found");
    }
  const  deletedProduct = products.splice(index,1);
    createProduct(products);
    return sendResponse(res,200,true,"Product deleted successfully", deletedProduct)
  }


};
export default productController;
