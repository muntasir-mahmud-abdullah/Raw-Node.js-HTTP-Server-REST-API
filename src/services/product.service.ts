import path from "node:path";
import fs from 'fs';
import { IProduct } from "../interfaces/product.interface";
const filePath = path.join(process.cwd(),"./src/database/db.json")
export const productService = ():IProduct[] => {
    const result = fs.readFileSync(filePath,'utf-8');
    return JSON.parse(result);
}

export const createProduct = (payload: IProduct[]) => {
    const result = fs.writeFileSync(filePath, JSON.stringify(payload))
}