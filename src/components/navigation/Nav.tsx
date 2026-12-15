import { NavLink } from "react-router-dom";
import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/react";

function Nav() {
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

      <Show when="signed-out">
        <SignInButton mode="modal" />
        <SignUpButton mode="modal" />
      </Show>

      <Show when="signed-in">
        <UserButton />
      </Show>
    </nav>
  );
}

export default Nav;