import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTheme } from "@/context/theme-provider";
import { loginApi } from "@/service/authService";
import { setUser } from "@/store/AuthSlice";
import { Eye, EyeOff, LoaderCircle, Lock, User } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
export default function LoginPage1() {
  const { theme } = useTheme();
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const dispatch = useDispatch();
  const [showPwd, setShowPwd] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  useEffect(() => {
    emailRef.current?.focus();
  }, []);

  const handleKeyDownEmail = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (!email) {
        setErrors((prev) => ({ ...prev, email: "Email is required" }));
      } else {
        setErrors((prev) => ({ ...prev, email: "" }));
        passwordRef.current?.focus();
      }
    }
  };

  const handleKeyDownPassword = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (!password) {
        setErrors((prev) => ({ ...prev, password: "Password is required" }));
      } else {
        setErrors((prev) => ({ ...prev, password: "" }));
        onLogin(e);
      }
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === "email") setEmail(value);
    if (name === "password") setPassword(value);
    setErrors({ ...errors, [name]: "" });
  };

  const onLogin = async (e) => {
    e.preventDefault();
    if (!loading) {
      let error = false;
      const errorObj = { ...errors };

      if (!email) {
        errorObj.email = "Email is required";
        error = true;
      }
      if (!password) {
        errorObj.password = "Password is required";
        error = true;
      }

      setErrors(errorObj);

      if (error) return;
      try {
        setLoading(true);
        const formData = { email, password };
        const resp = await loginApi(formData);
        const { data, token } = resp.data;

        dispatch(setUser(data));
        if (import.meta.env.VITE_BASE_URL.startsWith("http://") && token) {
          localStorage.setItem("TOKEN", token);
        }
        window.location.replace("/dashboard");
      } catch (error) {
        toast.error(
          error?.response?.data?.message ||
            error?.response?.data?.error ||
            "Failed to login",
        );
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="grid min-h-svh lg:grid-cols-8">
      <div className="flex flex-col gap-4 p-6 md:p-10 lg:col-span-3">
        <div className="flex justify-center gap-2 md:justify-start">
          <a href="/" className="flex items-center gap-2 font-medium">
            <div className="bg-white shadow flex size-8 items-center justify-center rounded-md">
              <img
                src="/images/inteli-logo.png"
                className="max-h-full max-w-full  object-contain"
              />{" "}
            </div>
            Intelisparkz
          </a>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-md flex flex-col gap-6 p-6 md:p-8">
            <div className="flex justify-center items-center gap-2">
              <img
                src={
                  theme == "light"
                    ? "/images/light-logo.png"
                    : "/images/dark-logo.png"
                }
                className="h-10 w-auto object-contain"
              />
              <img
                src={
                  theme == "light"
                    ? "/images/light-text.png"
                    : "/images/dark-text.png"
                }
                className="h-9.5 w-auto object-contain"
              />
            </div>
            <p className="text-sm font-medium text-center text-muted-foreground ">
              Welcome back! Let’s keep your account protected.
            </p>

            <div className="relative w-full flex items-center justify-center mb-2">
              <hr className="w-2/3" />
              <span className="absolute px-2 text-xs text-muted-foreground bg-card">
                Secure Login
              </span>
            </div>
            <div className="space-y-4 lg:space-y-6">
              <div>
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Input
                    id="email"
                    type="email"
                    name="email"
                    ref={emailRef}
                    invalid={errors?.email}
                    onChange={handleInputChange}
                    placeholder="Enter Email"
                    className="ps-10"
                    onKeyDown={handleKeyDownEmail}
                  />
                  <User
                    className="absolute top-1/2 left-3 -translate-y-1/2 text-primary pointer-events-none"
                    size={16}
                  />
                </div>
              </div>
              <div>
                <div className="flex mb-3">
                  <Label htmlFor="password" className="mb-0">
                    Password
                  </Label>
                  <a
                    href="/templates/dashboard/shadcn-dashboard-landing-template/auth/forgot-password-3"
                    className="ml-auto text-sm underline-offset-2 hover:underline text-blue-600"
                  >
                    Forgot your password?
                  </a>
                </div>
                <div className="relative">
                  <Input
                    id="password"
                    ref={passwordRef}
                    invalid={errors?.password}
                    type={showPwd ? "text" : "password"}
                    placeholder="Enter Password"
                    name="password"
                    value={password}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDownPassword}
                    className="px-10"
                  />
                  <Lock
                    className="absolute top-1/2 left-3 -translate-y-1/2 text-primary pointer-events-none"
                    size={16}
                  />
                  <div
                    className="absolute top-1/2 right-4 -translate-y-1/2 cursor-pointer"
                    onClick={() => setShowPwd((prev) => !prev)}
                  >
                    {showPwd ? <Eye size={16} /> : <EyeOff size={16} />}
                  </div>
                </div>
              </div>
            </div>
            <Button
              className="w-full cursor-pointer"
              onClick={onLogin}
              disabled={loading}
            >
              {loading && <LoaderCircle className="animate-spin" size={15} />}
              Login
            </Button>
            <div className="text-center text-sm">
              Don&apos;t have an account?{" "}
              <a
                href="/templates/dashboard/shadcn-dashboard-landing-template/auth/sign-up-3"
                className="underline underline-offset-4"
              >
                Sign up
              </a>
            </div>
            <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
              <a href="#">Terms of Service</a> and{" "}
              <a href="#">Privacy Policy</a>.
            </div>
          </div>
        </div>
      </div>
      <div className="bg-muted m-2 rounded-lg overflow-hidden mask-l-from-80% relative hidden lg:block lg:col-span-5">
        <img
          src="https://ui.shadcn.com/placeholder.svg"
          alt="Image"
          className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.95] dark:invert"
        />
      </div>
    </div>
  );
}
