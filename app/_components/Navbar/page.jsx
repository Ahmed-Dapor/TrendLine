'use client'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import { useRouter } from 'next/navigation.js';
import { useContext } from 'react';
import { UserContext } from '@/app/Context/UserContext.jsx';
import Image from 'next/image.js';
import logo from '../../../assets/TT LogoTT Logo 1.png'

export default function Navbar() {

    const { logout, userToken } = useContext(UserContext);

    const handleLogout = () => {
        logout();
        router.push("/login");
    };


    let router = useRouter()

    function navigate(path) {
        router.push(path)
    }

    return (
        <Box sx={{ flexGrow: 1 }}>
            <AppBar
                position="static"
                elevation={0}
                sx={{
                    backgroundColor: "#ffffff",
                    color: "#8A8A8A", // ← text color
                }}
            >
                <Toolbar sx={{ display: "flex" }}>

                    {/* Left - Logo */}
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                        <Image src={logo} alt="logo" height={40} />
                    </Box>

                    {/* Center - Menu */}
                    <Box sx={{ flexGrow: 1, display: "flex", justifyContent: "center" }}>
                        <Box
                            component="ul"
                            sx={{
                                display: "flex",
                                gap: "30px",
                                listStyle: "none",
                                m: 0,
                                p: 0,
                                color: "#8A8A8A",
                            }}
                        >
                            {userToken && <>
                                <li style={{ cursor: "pointer" }} onClick={() => navigate("/")}>Home</li>
                                <li style={{ cursor: "pointer" }}>Category</li>
                                <li style={{ cursor: "pointer" }}>About Us</li>
                                <li style={{ cursor: "pointer" }}>Contact Us</li>
                                <li style={{ cursor: "pointer" }} onClick={() => navigate("/productDetails")} >Product Details</li>

                            </>
                            }
                        </Box>
                    </Box>

                    {/* Right - Auth */}
                    <Box sx={{ display: "flex", gap: 1 }}>
                        {userToken ? (
                            <Button onClick={() => handleLogout()} sx={{ color: "#8A8A8A" }}>Logout</Button>
                        ) : (
                            <>
                                <Button
                                    onClick={() => navigate("/register")}
                                    sx={{ color: "#8A8A8A" }}
                                >
                                    Register
                                </Button>
                                <Button
                                    onClick={() => navigate("/login")}
                                    sx={{ color: "#8A8A8A" }}
                                >
                                    Login
                                </Button>
                            </>
                        )}
                    </Box>

                </Toolbar>
            </AppBar>
        </Box>



        // <Box>
        //     <Navbar>
        //         <div style={{display:"flex" , flexDirection:"row" , paddingRight:"15px"}}>

        //             <div>
        //                imag
        //             </div>


        //             <div></div>


        //             <div></div>




        //         </div>
        //     </Navbar>
        // </Box>
    );
}

