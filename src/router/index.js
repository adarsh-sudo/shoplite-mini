import {createBrowserRouter} from "react-router";
import Layout from "../components/layout/Layout";
import Home from "../pages/home/Home";
import Products from "../pages/product/Products";
import ProductDetail, { ProductDetailFallback, ProductDetailError } from "../pages/product/ProductDetail";
import { productDetailLoader } from "../pages/product/productDetailLoader";
import About from "../pages/about/About";
import NotFound from "../pages/not-found/NotFound";
import Cart from "../pages/cart/Cart"
import Category from "../pages/product/Category";


//Note  Component: (a reference) rather than element: ( <Component /> ). Both work; Component plays better with lazy loading.
export const router = createBrowserRouter([
{
path: '/',
Component: Layout,
children:[
    {
        path: '/',
        Component: Home
    },
    {
        path: 'products',
        Component: Products
    },
    {
        path: 'products/:productId',
        loader: productDetailLoader,
        Component: ProductDetail,
        HydrateFallback: ProductDetailFallback,
        ErrorBoundary: ProductDetailError
    },
    {
        path: 'about',
        Component: About
    },
    {
        path: 'cart',
        Component: Cart
    },
    {
        // optional param keeps Category mounted while switching categories
        path: 'category-list/:categoryName?',
        Component: Category
    },
    {
        path: '*',
        Component: NotFound
    },
]
}
]);