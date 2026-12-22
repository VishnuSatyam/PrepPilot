import { SignInButton } from "@clerk/clerk-react";

function App() {
  return (
    <>
      <h1>Welcome to PrepPilot</h1>
      <SignInButton mode="modal">
        <button>Sign In</button>
      </SignInButton>
    </>
  );
}

export default App;
