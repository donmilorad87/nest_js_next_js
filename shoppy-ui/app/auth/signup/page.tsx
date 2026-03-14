import { Button, Stack, TextField } from "@mui/material";
import Link from "next/link";

export default function Singnup() {
    return (
        <Stack direction="column" spacing={2} alignItems="center" className="w-full max-w-xs">
            <TextField label="Email" variant="outlined" fullWidth />
            <TextField label="Password" variant="outlined" fullWidth type="password" />

            <Button variant="contained" color="primary" fullWidth>
                Sign Up
            </Button>

            <Link href="/auth/login" className="text-sm text-blue-500">
                Already have an account? Login
            </Link>
        </Stack>
    );
}
