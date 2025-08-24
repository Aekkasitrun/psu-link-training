import type { Route } from "./+types/home";
import useAuthStore from "~/stores/auth";
import UrlShortener from "~/components/UrlShortener";
import { Box, Button } from "@mui/material";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  const { user, isAuthenticated, logout } = useAuthStore();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div>
      {isAuthenticated && user ? (
        <div>
          <p>Welcome, {user.username}!</p>
          <UrlShortener />
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
            <Button variant="outlined" onClick={handleLogout}>
              Logout
            </Button>
          </Box>
        </div>
      ) : (
        <div>
          <p>Please log in to continue</p>
        </div>
      )}
    </div>
  );
}
