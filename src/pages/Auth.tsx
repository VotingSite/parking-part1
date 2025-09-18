import { useState } from "react";
import { MobileContainer } from "@/components/ui/mobile-container";
import { GradientCard } from "@/components/ui/gradient-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Car, Lock, Mail, User, Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";

function GoogleIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-5 h-5">
      <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303C33.675 32.091 29.223 35 24 35c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 5.1 29.268 3 24 3 12.955 3 4 11.955 4 23s8.955 20 20 20 19-8.955 19-20c0-1.341-.138-2.651-.389-3.917z"/>
      <path fill="#FF3D00" d="M6.306 14.691l6.571 4.817C14.655 16.108 18.961 13 24 13c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 5.1 29.268 3 24 3 16.318 3 9.657 7.337 6.306 14.691z"/>
      <path fill="#4CAF50" d="M24 43c5.166 0 9.86-1.977 13.409-5.197l-6.191-5.238C29.11 34.091 26.68 35 24 35c-5.198 0-9.632-3.899-10.965-9.102l-6.6 5.086C9.746 38.556 16.377 43 24 43z"/>
      <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-1.032 3.091-3.354 5.524-6.094 6.566l6.191 5.238C37.049 36.798 39 32.333 39 27c0-1.341-.138-2.651-.389-3.917z"/>
    </svg>
  );
}

function GoogleButton() {
  const { loginWithGoogle } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleGoogle = async () => {
    setLoading(true);
    const res = await loginWithGoogle();
    setLoading(false);
    if (res.success) {
      toast({ title: "Welcome!", description: "Signed in with Google." });
    } else {
      toast({ title: "Google sign-in failed", description: res.error || "Please try again.", variant: "destructive" });
    }
  };

  return (
    <Button variant="outline" className="w-full" onClick={handleGoogle} disabled={loading}>
      {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <GoogleIcon />}
      {loading ? 'Signing in...' : 'Continue with Google'}
    </Button>
  );
}

interface AuthProps {
  onLogin: () => void;
}

export default function Auth({ onLogin }: AuthProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isLogin) {
      const normalized = phone.replace(/[^\d]/g, '');
      const ten = normalized.startsWith('91') && normalized.length === 12 ? normalized.slice(2) : normalized;
      const valid = /^[6-9]\d{9}$/.test(ten);
      if (!valid) {
        toast({ title: 'Enter a valid Indian mobile number', description: 'Example: +91 9876543210', variant: 'destructive' });
        return;
      }
    }

    setIsLoading(true);

    try {
      const normalized = phone.replace(/[^\d]/g, '');
      const ten = normalized.startsWith('91') && normalized.length === 12 ? normalized.slice(2) : normalized;
      const e164 = ten ? `+91${ten}` : undefined;

      const result = await login(email, password, !isLogin ? name : undefined, !isLogin ? e164 : undefined);

      if (result.success) {
        toast({
          title: isLogin ? "Welcome back!" : "Account created!",
          description: isLogin ? "You've been signed in successfully." : "Your account has been created successfully.",
        });
        onLogin();
      } else {
        toast({
          title: "Authentication failed",
          description: result.error || "Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Something went wrong",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <MobileContainer>
      <div className="min-h-screen flex flex-col items-center justify-center p-6 animate-fade-in">
        {/* Logo and Title */}
        <div className="text-center mb-8 animate-bounce-in">
          <div className="w-24 h-24 bg-gradient-primary rounded-3xl flex items-center justify-center mb-6 mx-auto shadow-glow-primary hover-glow animate-float">
            <Car className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-3xl font-bold gradient-text mb-3">ParkEasy</h1>
          <p className="text-muted-foreground text-lg">Find your perfect parking spot</p>
        </div>

        {/* Auth Form */}
        <GradientCard className="w-full p-8 glass animate-slide-in-up hover-lift">
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-semibold text-card-foreground gradient-text">
                {isLogin ? "Welcome Back" : "Create Account"}
              </h2>
              <p className="text-muted-foreground mt-2">
                {isLogin ? "Sign in to continue your journey" : "Join the future of parking"}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-medium">Full Name</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="name"
                        type="text"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-sm font-medium">Mobile (India)</Label>
                    <div className="relative">
                      <span className="absolute left-3 top-2.5 text-sm text-muted-foreground">+91</span>
                      <Input
                        id="phone"
                        type="tel"
                        inputMode="numeric"
                        placeholder="9876543210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">10-digit number starting with 6-9</p>
                  </div>
                </>
              )}

              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-primary border-0 shadow-glow-primary hover-glow"
                size="lg"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    {isLogin ? "Signing in..." : "Creating account..."}
                  </>
                ) : (
                  <>{isLogin ? "Sign In" : "Create Account"}</>
                )}
              </Button>
            </form>

            <div className="relative py-2">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
              </div>
            </div>

            <GoogleButton />

            <div className="text-center pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground">
                {isLogin ? "Don't have an account?" : "Already have an account?"}
                <button
                  onClick={() => setIsLogin(!isLogin)}
                  className="ml-1 text-primary font-medium hover:underline"
                >
                  {isLogin ? "Sign up" : "Sign in"}
                </button>
              </p>
            </div>
          </div>
        </GradientCard>
      </div>
    </MobileContainer>
  );
}
