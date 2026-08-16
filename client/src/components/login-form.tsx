import { useState, type FormEvent } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { cn } from "../lib/utils"
import { Button } from "./ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "./ui/field"
import { Input } from "./ui/input"
import { clearError, login } from '../store/slices/authSlice'
import type { AppDispatch, RootState } from '../store'

export function LoginForm({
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
    const emailOrPhone = String(formData.get('email') ?? '').trim()
    const password = String(formData.get('password') ?? '')

    if (!emailOrPhone || !password) {
      setFormError('Enter your email/phone and password to continue.')
      return
    }

    try {
      await dispatch(login({ email: emailOrPhone, password })).unwrap()
      navigate('/')
    } catch {
      // The server message is stored in the auth slice.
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
          w-full max-w-[520px]
          rounded-xl
          border border-white/10
          bg-[#080d0b]/95
          text-white
          shadow-2xl
          backdrop-blur-xl
        "
      >
        <CardHeader className="space-y-2 px-8 pt-9 pb-7 text-center">
          <CardTitle className="text-3xl font-semibold tracking-tight text-white">
            Welcome back
          </CardTitle>

          <CardDescription className="text-sm text-white/55">
            Login to your Nila Foods account
          </CardDescription>
        </CardHeader>

        <CardContent className="px-8 pb-10">
          <form onSubmit={handleSubmit} noValidate>
            <FieldGroup className="gap-6">

              {/* Google Login */}
              <Field className="gap-3">
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => window.location.href = '/api/auth/google'}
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
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-white/15" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-[#080d0b] px-2 text-white/45">
                    Or continue with
                  </span>
                </div>
              </div>

              {/* Email or Phone */}
              <Field className="gap-2">
                <FieldLabel
                  htmlFor="email"
                  className="text-sm font-medium text-white"
                >
                  Email or Phone Number
                </FieldLabel>

                <Input
                  id="email"
                  name="email"
                  type="text"
                  placeholder="m@example.com or +91 XXXXX XXXXX"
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
                <div className="flex items-center justify-between">
                  <FieldLabel
                    htmlFor="password"
                    className="text-sm font-medium text-white"
                  >
                    Password
                  </FieldLabel>

                  <Link
                    to="/forgot-password"
                    className="
                      text-sm
                      text-white/55
                      underline-offset-4
                      hover:text-[#acff9f]
                      hover:underline
                    "
                  >
                    Forgot your password?
                  </Link>
                </div>

                <Input
                  id="password"
                  name="password"
                  type="password"
                  required
                  className="
                    h-11
                    border-white/15
                    bg-white/[0.04]
                    text-white
                    focus-visible:border-[#acff9f]/60
                    focus-visible:ring-[#acff9f]/20
                  "
                />
              </Field>

              {/* Login */}
              <Field className="gap-3 pt-1">
                {(formError || error) && (
                  <p className="text-center text-sm text-red-300" role="alert">{formError || error}</p>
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
                  {loading ? 'Signing in…' : 'Login'}
                </Button>

                <FieldDescription className="text-center text-sm text-white/50">
                  Don't have an account?{" "}
                  <a
                    href="/register"
                    className="
                      text-[#acff9f]
                      underline-offset-4
                      hover:underline
                    "
                  >
                    Sign up
                  </a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>

      {/* Terms outside card */}
      <FieldDescription
        className="
          mt-5
          max-w-[520px]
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
