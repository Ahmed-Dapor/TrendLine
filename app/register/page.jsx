'use client'
import { Alert, Box, Button, Paper, TextField } from "@mui/material";
import axios from "axios";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import { useContext, useState } from "react";
import SaveIcon from '@mui/icons-material/Save';
import { UserContext } from "../Context/UserContext.jsx";


export default function Register() {

    let router = useRouter()

    const [apiError, setApiError] = useState(null)
    const [loading, setLoading] = useState(false)

    let {setRegisterToken}=useContext(UserContext)

    async function register(values) {

        try {
            setLoading(true)
            let { data } = await axios.post(`https://tinytales.trendline.marketing/api/auth/register`, values)
            

            setRegisterToken(data.data.token)

            router.push('/verification')

            console.log(data);

        } catch (error) {
            console.log(error.response.data.message);
            setApiError(error.response.data.message)
            setLoading(false)

        }

    }

    let { handleSubmit, handleChange, values } = useFormik({
        initialValues: {
            name: "",
            email: "",
            mobile: "",
            mobile_country_code: "",
            password: "",
            password_confirmation: ""
        }, onSubmit: register
    })


    return <>

        <Box sx={{ display: "flex", justifyContent: "center", }}>

            <Paper elevation={10} sx={{ p: 3, m: 3, width: "500px" }}>

                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
                    {apiError && <Alert severity="error">{apiError}</Alert>}
                    <h1 style={{ fontSize: "30px", fontWeight: "bold" , fontFamily:"sans-serif" }}>Register Now :</h1>
                    <TextField color="#BE968E" onChange={handleChange} value={values.name} type="text" id="name" label="Name:" variant="standard" />
                    <TextField color="#BE968E" onChange={handleChange} value={values.email} type="text" id="email" label="Email:" variant="standard" />
                    <TextField color="#BE968E" onChange={handleChange} value={values.mobile} type="text" id="mobile" label="Mobile:" variant="standard" />
                    <TextField color="#BE968E" onChange={handleChange} value={values.mobile_country_code} type="text" id="mobile_country_code" label="Mobile Country Code:" variant="standard" />
                    <TextField color="#BE968E" onChange={handleChange} value={values.password} type="password" id="password" label="Password:" variant="standard" />
                    <TextField color="#BE968E" onChange={handleChange} value={values.password_confirmation} type="password" id="password_confirmation" label="Confirm Password :" variant="standard" />
                    {loading ? <Button fullWidth sx={{ backgroundColor: "#BE968E" }} loading loadingPosition="end" endIcon={<SaveIcon />} variant="outlined">Loading</Button> :
                        <Button sx={{ backgroundColor: "#BE968E" }} type="submit" variant="contained">Register</Button>
                    }
                </form>

            </Paper>
        </Box>


    </>
}
