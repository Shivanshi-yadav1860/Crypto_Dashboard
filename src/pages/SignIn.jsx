import { useState } from "react";
import Card from "../Components/common/Card";
import Button from "../Components/common/Button";

const SignIn = ({ setRoute }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <Card>
          <h2 className="text-2xl font-bold mb-6 text-center">Sign In</h2>

          <input
            type="email"
            placeholder="Email"
            className="w-full mb-3 px-4 py-2 rounded-lg bg-slate-800 border border-slate-700"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full mb-4 px-4 py-2 rounded-lg bg-slate-800 border border-slate-700"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button
            className="w-full bg-blue-600 border-blue-600 hover:bg-blue-500"
            onClick={() => setRoute("dashboard")}
          >
            Sign In
          </Button>
        </Card>
      </div>
    </div>
  );
};

export default SignIn;