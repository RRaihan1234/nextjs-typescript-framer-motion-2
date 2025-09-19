import { signIn } from "next-auth/react"
const GoogleAuth = () => {
  return (
    <div>
           <button 
                onClick={() => signIn("google")} 
                className="bg-orange-300 m-4 rounded flex justify-center items-center w-36 cursor-pointer"
                >
                   Sign in using Google
            </button>
    </div>
  )
}

export default GoogleAuth;