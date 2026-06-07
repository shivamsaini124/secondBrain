import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import Input from "../components/ui/Input";
import { useRef, useState } from "react";
import { signup } from "../logic/auth";

const Signup = () => {
    const [loading, setLoading] = useState<boolean>(false);
    const usernameRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const navigate = useNavigate();

    const handleSignUp = async  () => {
        if(!usernameRef.current || !passwordRef.current) return;
        setLoading(true);

        const sucess:boolean = await signup(usernameRef.current.value, passwordRef.current.value);
        
        if(sucess){
            navigate("/signin");
        }
        
        setLoading(false);
    }

    return (
        <div className="flex justify-center items-center bg-gray-400 h-screen w-screen">'
            <Card cardStyle="w-xl flex flex-col gap-8 items-center p-8">
                <p className="font-bold text-3xl">Sign Up</p>
                <div className="w-full flex flex-col gap-4">
                    <Input ref={usernameRef} placeholder={"username"} divStyle="bg-gray-200 w-full p-3 rounded-lg" />
                    <Input ref={passwordRef} placeholder={"password"} divStyle="bg-gray-200 w-full p-3 rounded-lg" />
                </div>
                <Button loading={loading} text="Sign Up" variant="secondary" size="lg" fullWidth={true} onClick={handleSignUp} />
                <p>
                    Already have account? <Link className="text-purple-400" to={"/signin"}>Sign In</Link>
                </p>
            </Card>
        </div>
    )
}

export default Signup;