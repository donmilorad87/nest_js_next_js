import { Button, Stack, TextField } from "@mui/material";
import Link from "next/link";

export default function Login() {
    return (
        <Stack direction="column" spacing={2} alignItems="center" className="w-full max-w-xs">
            <TextField label="Email" variant="outlined" fullWidth />
            <TextField label="Password" variant="outlined" fullWidth type="password" />

            <Button variant="contained" color="primary" fullWidth>
                Login
            </Button>

            <Link href="/auth/signup" className="text-sm text-blue-500">
                Don`t have an account? Sign up
            </Link>
        </Stack>
    );
}
