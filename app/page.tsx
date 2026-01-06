'use client'

import { useRouter } from "next/router";
import { useContext, useEffect } from "react";
import { UserContext } from "./Context/UserContext";
import ProtectedRoute from "./ProtectedRoute/ProtectedRoute"

export default function Home() {

 

  const { userName } = useContext(UserContext)

  return <>
<ProtectedRoute>
    <div style={{justifyContent:"center" , alignContent:"center" , justifyItems:"center"}}>
      <h1 className="text-3xl font-bold " >
      Welcom Mr : {userName}
    </h1>

    </div>




















</ProtectedRoute>
  </>
}
