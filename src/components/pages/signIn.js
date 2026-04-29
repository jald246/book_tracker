
import React, { useContext } from "react";

import { authContext } from "./auth-context";

import { FcGoogle } from "react-icons/fc";

function SignIn() {
  const { googleLoginHandler } = useContext(authContext);

  return (
    <main className="container max-w-2xl px-6 mx-auto bg-slate-800">
      <h1 className="mb-6 text-6xl font-bold text-center">Welcome to your Library!</h1>

      <div className="flex flex-col overflow-hidden shadow-md shadow-slate-500 bg-slate-800 rounded-2xl">
        <div className="h-52 px-4 py-4">
          <img className="object-cover w-full h-full rounded" src="https://images.unsplash.com/photo-1602722053020-af31042989d5?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="library"/>
        </div>

        <div className="px-4 py-4 text-center">
          <h4 className="text-2xl">Please log in to show your catalog</h4>

          <button
            onClick={googleLoginHandler}
            className="flex justify-center gap-2 p-4 mx-auto mt-6 font-medium text-black align-middle rounded-lg"
          >
            <FcGoogle className="text-2xl" />Google
          </button>
        </div>
      </div>
    </main>
  );
}

export default SignIn;