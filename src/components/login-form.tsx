"use client"

import { useState } from "react"
import { login } from "@/app/auth/actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Loader2, Mail, Lock, ShieldCheck } from "lucide-react"
import { cn } from "@/lib/utils"

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [isLoading, setIsLoading] = useState(false)

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="border border-border/50 bg-card/50 backdrop-blur-xl shadow-2xl rounded-3xl overflow-hidden relative z-10">        
        <CardHeader className="space-y-1 pb-6 pt-8 text-center">
          <CardTitle className="text-2xl font-bold tracking-tight">
            Login to account
          </CardTitle>
          <CardDescription className="text-sm font-medium">
            Enter your email below to login to your dashboard
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form 
            id="auth-form" 
            action={async (formData) => {
              setIsLoading(true)
              try {
                await login(formData)
              } catch (error) {
                // Error handling is handled in actions or via redirect params
              } finally {
                setIsLoading(false)
              }
            }}
          >
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/80 ml-1">Email</FieldLabel>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <Input 
                    id="email" 
                    name="email" 
                    type="email" 
                    placeholder="admin@klinik.com" 
                    className="h-12 pl-12 rounded-xl bg-muted/30 border-border/50 focus:bg-background transition-all focus:ring-primary/20" 
                    required 
                  />
                </div>
              </Field>
              
              <Field>
                <div className="flex items-center justify-between ml-1">
                  <FieldLabel htmlFor="password" className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/80">Password</FieldLabel>
                  <button
                    type="button"
                    className="text-[10px] font-bold text-primary hover:text-primary/80 transition-colors uppercase tracking-wider underline-offset-4 hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <Input 
                    id="password" 
                    name="password" 
                    type="password" 
                    placeholder="••••••••"
                    className="h-12 pl-12 rounded-xl bg-muted/30 border-border/50 focus:bg-background transition-all focus:ring-primary/20" 
                    required 
                  />
                </div>
              </Field>

              <Field className="pt-2">
                <Button 
                  type="submit" 
                  className="w-full h-12 rounded-xl font-bold uppercase tracking-widest shadow-xl shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    "Login"
                  )}
                </Button>
                
                <Button 
                  variant="outline" 
                  type="button" 
                  className="w-full h-11 rounded-xl font-bold uppercase tracking-widest mt-3 border-border/50 bg-background/50 hover:bg-background transition-all"
                >
                  <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  Login with Google
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>

        <CardFooter className="pb-8 pt-2 flex flex-col gap-4">
           <div className="flex items-center justify-center gap-4 w-full px-2 opacity-50">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              <span className="text-[10px] font-bold uppercase tracking-widest">End-to-End Encrypted</span>
           </div>
        </CardFooter>
      </Card>
    </div>
  )
}
