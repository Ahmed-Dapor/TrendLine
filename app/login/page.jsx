'use client'
import { Alert, Box, Button, Paper, TextField } from "@mui/material";
import axios from "axios";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import { useContext, useState } from "react";
import SaveIcon from '@mui/icons-material/Save';
import { UserContext } from "../Context/UserContext.jsx";


export default function Login() {

    let router = useRouter()

    const [apiError, setApiError] = useState(null)
    const [loading, setLoading] = useState(false)
    let{setUserName , setUserToken}=useContext(UserContext)

    async function login(values) {

        try {
            setLoading(true)
            let { data } = await axios.post(`https://tinytales.trendline.marketing/api/auth/login`, values)
            localStorage.setItem('userToken', data.data.token)
            
            setUserToken(data?.data.token)
            setUserName(data?.data.name)
            
            
            router.push('/')

            console.log(data);

        } catch (error) {
            console.log(error.response.data.message);
            setApiError(error.response.data.message)
            setLoading(false)

        }

    }

    let { handleSubmit, handleChange, values } = useFormik({
        initialValues: {
           
            email: "",
           
            password: "",
           
        }, onSubmit: login
    })


    return <>

        <Box sx={{ display: "flex", justifyContent: "center", }}>

            <Paper elevation={10} sx={{ p: 3, m: 3, width: "500px" }}>

                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
                    {apiError && <Alert severity="error">{apiError}</Alert>}
                    <h1 style={{ fontSize: "30px", fontWeight: "bold" , fontFamily:"sans-serif" }}>Login Now :</h1>
                    <TextField color="#BE968E" onChange={handleChange} value={values.email} type="text" id="email" label="Email:" variant="standard" />
                    <TextField color="#BE968E" onChange={handleChange} value={values.password} type="password" id="password" label="Password:" variant="standard" />
                    {loading ? <Button fullWidth sx={{ backgroundColor: "#BE968E" }} loading loadingPosition="end" endIcon={<SaveIcon />} variant="outlined">Loading</Button> :
                        <Button sx={{ backgroundColor: "#BE968E" }} type="submit" variant="contained">Login</Button>
                    }
                </form>

            </Paper>
        </Box>


    </>
}
