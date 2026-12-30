import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Eye, EyeOff, Info, Lock, LogIn, User, Wand2 } from "lucide-react";
import { checkCredentials, DEMO_ADMIN, isAdminLoggedIn, setAdminLoggedIn } from "@/lib/admin-auth";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LogoMark } from "@/components/site/Logo";
import { SmartImage } from "@/components/site/SmartImage";
import { btn } from "@/components/site/btn";

export const Route = createFileRoute("/admin/login")({
  head: () => ({
    meta: [
      { title: "Admin Login | SMART & SECURE House Keeping Services" },
      { name: "description", content: "Demo admin login for the SMART & SECURE website." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Admin Login | SMART & SECURE" },
      { property: "og:description", content: "Demo admin login for the SMART & SECURE website." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminLoginPage,
});

function AdminLoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<{ username?: string; password?: string; form?: string }>({});

  useEffect(() => {
    if (isAdminLoggedIn()) void navigate({ to: "/admin/dashboard", replace: true });
  }, [navigate]);

  function submit(event: FormEvent) {
    event.preventDefault();
    const next: typeof errors = {};
    if (!username.trim()) next.username = "Please enter the username.";
    if (!password) next.password = "Please enter the password.";
    if (!next.username && !next.password && !checkCredentials(username, password))
      next.form = "Incorrect username or password. Use the demo credentials shown below.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setAdminLoggedIn(true);
    void navigate({ to: "/admin/dashboard" });
  }

  return (
    <div className="grid min-h-screen bg-secondary lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-primary lg:block">
        <SmartImage
          src="/images/about-team.webp"
          alt=""
          priority
          className="absolute inset-0 size-full object-cover"
        />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative flex h-full flex-col justify-end p-12">
          <p className="font-deva text-3xl font-bold text-sky">स्वच्छ घर.. सुंदर घर!</p>
          <h2 className="mt-3 max-w-md text-4xl font-extrabold text-primary-foreground">
            Manage your website content in one place
          </h2>
          <p className="mt-3 max-w-md text-primary-foreground/80">
            Services, packages, gallery, testimonials, enquiries and contact details.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
          >
            <ArrowLeft className="size-4" /> Back to website
          </Link>
          <div className="mt-5 rounded-3xl border border-border bg-card p-7 shadow-card sm:p-9">
            <div className="flex items-center gap-3">
              <LogoMark className="size-12" />
              <div>
                <h1 className="text-2xl font-extrabold text-primary">Admin Login</h1>
                <p className="text-sm text-muted-foreground">
                  SMART &amp; SECURE House Keeping Services
                </p>
              </div>
            </div>

            <form onSubmit={submit} noValidate className="mt-7 grid gap-4">
              <div className="grid gap-1.5">
                <Label htmlFor="admin-username">Username</Label>
                <div className="relative">
                  <User className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="admin-username"
                    className="pl-9"
                    autoComplete="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    aria-invalid={Boolean(errors.username)}
                  />
                </div>
                {errors.username ? (
                  <p className="text-xs font-medium text-destructive">{errors.username}</p>
                ) : null}
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="admin-password">Password</Label>
                <div className="relative">
                  <Lock className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="admin-password"
                    className="px-9"
                    type={show ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    aria-invalid={Boolean(errors.password)}
                  />
                  <button
                    type="button"
                    onClick={() => setShow((v) => !v)}
                    aria-label={show ? "Hide password" : "Show password"}
                    className="absolute top-1/2 right-2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-accent hover:text-brand"
                  >
                    {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
                {errors.password ? (
                  <p className="text-xs font-medium text-destructive">{errors.password}</p>
                ) : null}
              </div>
              {errors.form ? (
                <p
                  role="alert"
                  className="rounded-xl bg-destructive/10 px-3 py-2 text-sm font-medium text-destructive"
                >
                  {errors.form}
                </p>
              ) : null}
              <button type="submit" className={btn({ size: "lg", className: "w-full" })}>
                <LogIn /> Login
              </button>
            </form>

            <div className="mt-6 rounded-2xl border border-sky/40 bg-accent p-4">
              <p className="text-xs font-bold tracking-wider text-brand uppercase">
                Demo Credentials
              </p>
              <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                <dt className="text-muted-foreground">Username</dt>
                <dd className="font-mono font-bold text-primary">{DEMO_ADMIN.username}</dd>
                <dt className="text-muted-foreground">Password</dt>
                <dd className="font-mono font-bold text-primary">{DEMO_ADMIN.password}</dd>
              </dl>
              <button
                type="button"
                onClick={() => {
                  setUsername(DEMO_ADMIN.username);
                  setPassword(DEMO_ADMIN.password);
                  setErrors({});
                }}
                className={btn({ variant: "sky", className: "mt-4 w-full" })}
              >
                <Wand2 /> Auto Fill Credentials
              </button>
            </div>

            <p className="mt-5 flex gap-2 text-xs leading-relaxed text-muted-foreground">
              <Info className="mt-0.5 size-4 shrink-0 text-brand" />
              This is demonstration-only authentication that runs in your browser. It is not
              production-grade security.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
