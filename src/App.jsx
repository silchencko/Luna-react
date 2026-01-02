import './App.css'
import { SignedIn, SignedOut, SignIn, UserButton, useUser } from "@clerk/clerk-react";
import StockList from "./components/StockList.jsx";

function App() {

  const { user } = useUser();

  return (
    <div className="app-container">
      <header>
        <h1>Luna</h1>
        <h3>Track your favorite Stocks</h3>
      </header>
      <SignedOut>
        <div>
          <h2>Welcome to Luna! 🚀</h2>
          <p>Please sign in to manage your stocks.</p>
          <SignIn></SignIn>
        </div>
      </SignedOut>
      <SignedIn>
        {
          user ? (
            <>
              <div className="user-header">
                <UserButton></UserButton>
                <p>Hello, {user.firstName || user.userName || "User"}! 🔥</p>
              </div>
              <StockList userId={user.id}></StockList>
            </>
          ) : <p>Loading User</p>
        }
      </SignedIn>
    </div>
  )
}

export default App
