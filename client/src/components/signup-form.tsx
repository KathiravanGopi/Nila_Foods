"use client"

import { useState, type FormEvent } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { cn } from "../../lib/utils"
import { Button } from "../../components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "../../components/ui/field"
import { Input } from "../../components/ui/input"
import { clearError, register } from "../../store/slices/authSlice"
import type { AppDispatch, RootState } from "../../store"

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()
  const { loading, error } = useSelector((state: RootState) => state.auth)
  const [formError, setFormError] = useState<string | null>(null)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormError(null)
    dispatch(clearError())

    const formData = new FormData(event.currentTarget)
    const password = String(formData.get("password") ?? "")
    const confirmPassword = String(formData.get("confirmPassword") ?? "")

    if (password !== confirmPassword) {
      setFormError("Passwords do not match")
      return
    }

    try {
      await dispatch(register({
        name: String(formData.get("name") ?? ""),
        email: String(formData.get("email") ?? ""),
        phone: String(formData.get("phone") ?? ""),
        password,
      })).unwrap()
      navigate("/")
    } catch {
      // The API message is already stored in the auth slice.
    }
  }

  return (
    <div
      className={cn(
        "relative z-10 flex w-full flex-col items-center px-4 pt-16 pb-12",
        className
      )}
      {...props}
    >
      <Card
        className="
          w-full max-w-130
          border-white/10
          bg-[#080b0a]/90
          text-white
          shadow-2xl
          backdrop-blur-xl
        "
      >
        <CardHeader className="px-8 text-center" style={{ paddingTop: "2rem" }}>
          <CardTitle className="text-2xl font-bold text-white">
            Create your account
          </CardTitle>

          <CardDescription className="text-sm text-white/55">
            Join Nila Foods and start your wellness journey
          </CardDescription>
        </CardHeader>

        <CardContent className="pb-8">
          <form style={{ paddingInline: "2rem" }} onSubmit={handleSubmit}>
            <FieldGroup className="gap-5">

              {/* Google */}
              <Field className="gap-3">
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => window.location.assign("/api/auth/google")}
                  className="
                    h-11 w-full
                    border-white/15
                    bg-white/[0.04]
                    text-white
                    hover:bg-white/[0.09]
                    hover:text-white
                  "
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="mr-2 size-5"
                  >
                    <path
                      d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                      fill="currentColor"
                    />
                  </svg>

                  Continue with Google
                </Button>
              </Field>

              {/* Separator */}
              <FieldSeparator className="text-white/40">
                <span className="px-2 text-xs text-white/45">
                  Or continue with
                </span>
              </FieldSeparator>

              <Field className="gap-2">
                <FieldLabel htmlFor="signup-phone" className="text-sm font-medium text-white">
                  Mobile number
                </FieldLabel>
                <Input
                  required
                  id="signup-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="+91 1234567890"
                  className="h-11 border-white/15 bg-white/[0.04] text-white placeholder:text-white/30 focus-visible:border-[#acff9f]/60 focus-visible:ring-[#acff9f]/20"
                />
              </Field>

              <Field className="gap-2">
                <FieldLabel htmlFor="signup-name" className="text-sm font-medium text-white">
                  Full name
                </FieldLabel>
                <Input
                  id="signup-name"
                  name="name"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                  className="h-11 border-white/15 bg-white/[0.04] text-white placeholder:text-white/30 focus-visible:border-[#acff9f]/60 focus-visible:ring-[#acff9f]/20"
                />
              </Field>

              {/* Email */}
              <Field className="gap-2">
                <FieldLabel
                  htmlFor="signup-email"
                  className="text-sm font-medium text-white"
                >
                  Email
                </FieldLabel>

                <Input
                  id="signup-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="abc@example.com"
                  required
                  className="
                    h-11
                    border-white/15
                    bg-white/[0.04]
                    text-white
                    placeholder:text-white/30
                    focus-visible:border-[#acff9f]/60
                    focus-visible:ring-[#acff9f]/20
                  "
                />
              </Field>

              {/* Password */}
              <Field className="gap-2">
                <FieldLabel
                  htmlFor="signup-password"
                  className="text-sm font-medium text-white"
                >
                  Password
                </FieldLabel>

                <Input
                  id="signup-password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Create a password"
                  required
                  className="
                    h-11
                    border-white/15
                    bg-white/4
                    text-white
                    placeholder:text-white/30
                    focus-visible:border-[#acff9f]/60
                    focus-visible:ring-[#acff9f]/20
                  "
                />
              </Field>

              {/* Confirm Password */}
              <Field className="gap-2">
                <FieldLabel
                  htmlFor="confirm-password"
                  className="text-sm font-medium text-white"
                >
                  Confirm Password
                </FieldLabel>

                <Input
                  id="confirm-password"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Confirm your password"
                  required
                  className="
                    h-11
                    border-white/15
                    bg-white/4
                    text-white
                    placeholder:text-white/30
                    focus-visible:border-[#acff9f]/60
                    focus-visible:ring-[#acff9f]/20
                  "
                />
              </Field>

              {/* Create Account */}
              <Field className="gap-3 pt-1">
                {(formError || error) && (
                  <p className="text-center text-sm text-red-300" role="alert">
                    {formError || error}
                  </p>
                )}
                <Button
                  type="submit"
                  disabled={loading}
                  className="
                    h-11 w-full
                    bg-[#acff9f]
                    text-black
                    font-semibold
                    hover:bg-[#9df08f]
                  "
                >
                  {loading ? "Creating account..." : "Create Account"}
                </Button>

                <FieldDescription className="text-center text-sm text-white/50">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="
                      text-[#acff9f]
                      underline-offset-4
                      hover:underline
                    "
                  >
                    Sign in
                  </Link>
                </FieldDescription>
              </Field>

            </FieldGroup>
          </form>
        </CardContent>
      </Card>

      {/* Terms */}
      <FieldDescription
        className="
          mt-5
          max-w-130
          px-6
          text-center
          text-xs
          leading-5
          text-white/40
        "
      >
        By clicking continue, you agree to our{" "}
        <a
          href="#"
          className="text-white/60 underline-offset-4 hover:underline"
        >
          Terms of Service
        </a>{" "}
        and{" "}
        <a
          href="#"
          className="text-white/60 underline-offset-4 hover:underline"
        >
          Privacy Policy
        </a>
        .
      </FieldDescription>
    </div>
  )
}
