"use client";

import { Box, Button, Paper, TextField, Alert } from "@mui/material";
import { useFormik } from "formik";
import axios from "axios";
import { useContext, useState } from "react";
import { UserContext } from "./../Context/UserContext.jsx";
import { useRouter } from "next/navigation";

export default function Verification() {
  const { registerToken, setRegisterToken } = useContext(UserContext);
  const router = useRouter();
  const [error, setError] = useState(null);

  const formik = useFormik({
    initialValues: { code: "" },
    onSubmit: async (values) => {
      try {
        await axios.post(
          "https://tinytales.trendline.marketing/api/auth/verify-email",
          { code: values.code },
          {
            headers: {
              Authorization: `Bearer ${registerToken}`,
              Accept: "application/json",
            },
          }
        );

       
        setRegisterToken(null);
        router.push("/login");
      } catch (err) {
        setError("Invalid verification code");
      }
    },
  });

  return (
    <Box display="flex" justifyContent="center">
      <Paper elevation={10} sx={{ p: 3, m: 3, width: "500px" }}>
        <form
          onSubmit={formik.handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "30px" }}
        >
          {error && <Alert severity="error">{error}</Alert>}
          <TextField
           color="#BE968E"
            name="code"
            label="Verification Code"
            value={formik.values.code}
            onChange={formik.handleChange}
          />
          <Button type="submit" sx={{ backgroundColor: "#BE968E", color: "#fff" }}>
            Verify
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
