// import { AdminPage } from "@/admin/pages/AdminPage";
import { AdminLayout } from "@/admin/pages/Layouts/AdminLayout";
import {HeroPage} from "@/components/customs/HeroPage";
import { HeroLayout } from "@/heroes/pages/hero/HeroLayouts/HeroLayout";
import { HomePage } from "@/heroes/pages/home/HomePage";
import { lazy } from "react";
import { createBrowserRouter, Navigate } from "react-router";

const SearchPage = lazy(()=>import ('@/heroes/pages/search/SearchPage'));
const AdminPage = lazy(()=> import ("@/admin/pages/AdminPage"));

export const router = createBrowserRouter([
    
    {
        path:'/',
        element: <HeroLayout/>,
        children:[
                
        {
            index: true, //path: '', esto no se pone, se pone index:true para indicar el que enseña
            element: <HomePage/>
        },
        {
            path: 'heroes/:idSlug',
            element: <HeroPage/>
        },
        {
            path: 'search',
            element: <SearchPage/>
        },
        {
            path:'*',
            element: <Navigate to = '/'/> 
        }
            ],


    },
    {
        path:'/admin',
        element: <AdminLayout/>,
        children:[
            {
                index:true,
                element: <AdminPage/>
            },
        ],
    },
   
    
    

]);