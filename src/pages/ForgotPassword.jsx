import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useFormik } from "formik";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import * as Yup from "yup";
import { auth } from "../firebase";
import { sendPasswordResetEmail } from "firebase/auth";
import { Mail, Lock, ArrowLeft } from "lucide-react";

function ForgotPassword() {
  const initialValues = {
    email: "",
  };
  const forgetSchema = Yup.object().shape({
    email: Yup.string().email("Invalid email").required("Email is required"),
  });
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: forgetSchema,
    onSubmit: async (values) => {
      setLoading(true);
      try {
        await sendPasswordResetEmail(auth, values.email);
        toast("Password reset email sent successfully!", {
          description: "Please check your email and follow the instructions to reset your password.",
        });
        formik.resetForm();
        navigate("/login");
      } catch (error) {
        toast("Error sending reset email", {
          description: error.message,
        });
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <div className="w-full max-w-md">
        <Card className="border shadow-sm">
          <CardHeader className="text-center pb-6">
            <div className="mx-auto w-14 h-14 bg-primary rounded-xl flex items-center justify-center mb-4 shadow-sm">
              <Lock className="w-7 h-7 text-primary-foreground" />
            </div>
            <CardTitle className="text-2xl font-bold mb-2">
              Forgot Password
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Enter your email address and we'll send you a link to reset your password
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <form>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="font-medium">
                    Email Address
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      value={formik.values.email}
                      onChange={formik.handleChange}
                      name="email"
                      className="pl-10"
                    />
                  </div>
                  {formik.errors.email && formik.touched.email && (
                    <span className="text-red-500 text-sm">{formik.errors.email}</span>
                  )}
                </div>
              </div>
            </form>
          </CardContent>
          <CardFooter className="flex-col gap-4 pt-6">
            <Button
              onClick={() => {
                formik.submitForm();
              }}
              className="w-full"
              disabled={loading}
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Sending Reset Link...
                </div>
              ) : (
                "Send Reset Link"
              )}
            </Button>
            <div className="text-center">
              <p className="text-muted-foreground text-sm">
                Remember your password?{" "}
                <Link 
                  to={"/login"} 
                  className="font-semibold hover:underline text-foreground flex items-center justify-center gap-1 mt-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to login
                </Link>
              </p>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

export default ForgotPassword;
