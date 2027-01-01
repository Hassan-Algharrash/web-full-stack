import { useContext } from "react";
import { useNavigate, Link } from "react-router";
import { AuthContext } from "../contexts/authContext";
import { AppBar, Toolbar, Box, Typography, Button } from "@mui/material";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBolt } from '@fortawesome/free-solid-svg-icons';
import { faMask } from '@fortawesome/free-solid-svg-icons';


const Header = () => {
  const context = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <AppBar position="static" elevation={0} sx={{ bgcolor: "#151515", mb: '1em'}}>
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
          <Typography
            variant="h5"
            component={Link}
            to="/"
            sx={{ color: "#7838A8", textDecoration: "none", fontWeight: "bold" }}
          >
            <FontAwesomeIcon icon={faBolt} style={{ color: "#FFD600" }} />
            Comic World
          </Typography>

          <Box component="nav" sx={{ display: "flex", gap: 3 }}>
            {context.isAuthenticated ? (
              <>
                <Button sx={{ color: "#FFD600" }} component={Link} to="/comics">
                            <FontAwesomeIcon icon={faMask} style={{ color: "#ED2939" }} />
                  Comic Collection
                </Button>
                <Button sx={{ color: "#1769AA" }} component={Link} to="/profile">
                  Profile
                </Button>
              </>
            ) : (
              <>
                <Button color="inherit" component={Link} to="/login">
                  Login
                </Button>
                <Button color="inherit" component={Link} to="/signup">
                  Signup
                </Button>
              </>
            )}
          </Box>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {context.isAuthenticated ? (
            <>
              <Typography>Welcome {context.userName}!</Typography>
              <Button
                color="inherit"
                variant="outlined"
                onClick={() => context.signout()}
              >
                Sign out
              </Button>
            </>
          ) : (
            <>
              <Typography>You are not logged in</Typography>
              <Button
                color="inherit"
                variant="outlined"
                onClick={() => navigate("/login")}
              >
                Login
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;

