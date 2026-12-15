
import { NavLink } from "react-router-dom";
import {
  useAuth,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/react";

function Nav() {
  const { isSignedIn, isLoaded } = useAuth();

  return (
    <nav>
      <NavLink to="/">Home</NavLink>
      {" | "}
      <NavLink to="/courses">Courses</NavLink>
      {" | "}
      <NavLink to="/assignments">Assignments</NavLink>
      {" | "}
      <NavLink to="/goals">Goals</NavLink>
      {" | "}

      {isLoaded && (
        isSignedIn ? (
          <UserButton />
        ) : (
          <>
            <SignInButton mode="modal">
              <button>Sign In</button>
            </SignInButton>

            {" "}

            <SignUpButton mode="modal">
              <button>Sign Up</button>
            </SignUpButton>
          </>
        )
      )}
    </nav>
  );
}

export default Nav;
