import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { useAuthStore } from "@/stores";
import { ROUTES } from "@/constants";
import { Messages } from "@/constants/messages";

// BR6: Credential validation → MSG_005
const signInSchema = z.object({
  email: z.string().email({ message: Messages.MSG_001 }), // BR2 - Email format
  password: z.string().min(1, { message: Messages.MSG_126 }), // Required field
});

type SignInFormValues = z.infer<typeof signInSchema>;

export function SigninForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const navigate = useNavigate();
  const { login, isLoading, mockLoginAsTeacher, mockLoginAsStudent } = useAuthStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
  });

  const onSubmit = async (data: SignInFormValues) => {
    try {
      await login({
        email: data.email,
        password: data.password,
      });

      // Get user role from store after login
      const user = useAuthStore.getState().user;

      toast.success(Messages.MSG_140); // Sign in success

      // Navigate based on role
      // Backend uses 'learner' instead of 'student'
      if (user?.role === "teacher") {
        navigate(ROUTES.TEACHER.DASHBOARD);
      } else if (user?.role === "learner") {
        navigate(ROUTES.STUDENT.DASHBOARD);
      } else if (user?.role === "admin") {
        navigate(ROUTES.TEACHER.DASHBOARD); // Admin goes to teacher dashboard
      }
    } catch (error) {
      // BR6: Invalid credentials → MSG_005
      // BR7: Account inactive/locked → MSG_006 (handled by backend)
      // BR8: Too many attempts → MSG_007 (handled by backend)
      toast.error(
        error instanceof Error ? error.message : Messages.MSG_005
      );
    }
  };

  // Quick login handlers for mock testing
  const handleQuickLoginTeacher = () => {
    mockLoginAsTeacher();
    toast.success("Đăng nhập nhanh với tài khoản Teacher!");
    navigate(ROUTES.TEACHER.DASHBOARD);
  };

  const handleQuickLoginStudent = () => {
    mockLoginAsStudent();
    toast.success("Đăng nhập nhanh với tài khoản Student!");
    navigate(ROUTES.STUDENT.DASHBOARD);
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      {/* Mock Quick Login Banner */}
      <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded text-center">
        <p className="font-bold">🧪 MOCK MODE - Dùng để test Frontend</p>
        <p className="text-sm">Không kết nối API thực, sử dụng mock data</p>
      </div>
      
      {/* Quick Login Buttons */}
      <Card className="border-dashed border-2 border-blue-300 bg-blue-50">
        <CardContent className="p-4">
          <h3 className="font-semibold text-center mb-3 text-blue-800">⚡ Đăng nhập nhanh (Mock)</h3>
          <div className="flex gap-3 justify-center">
            <Button 
              type="button"
              variant="outline"
              className="bg-green-500 hover:bg-green-600 text-white border-green-600"
              onClick={handleQuickLoginTeacher}
            >
              👨‍🏫 Đăng nhập Teacher
            </Button>
            <Button 
              type="button"
              variant="outline"
              className="bg-purple-500 hover:bg-purple-600 text-white border-purple-600"
              onClick={handleQuickLoginStudent}
            >
              👨‍🎓 Đăng nhập Student
            </Button>
          </div>
          <p className="text-xs text-center mt-2 text-gray-500">
            Hoặc đăng nhập với email: Password123!
          </p>
        </CardContent>
      </Card>

      <Card className="overflow-hidden p-0 border-border">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form className="p-6 md:p-8" onSubmit={handleSubmit(onSubmit)}>
            <div className="flex flex-col gap-6">
              {/* Header*/}
              <div className="flex flex-col items-center gap-2 text-center">
                <a href="/" className="mx-auto block w-fit text-center">
                  <img src="/logo.svg" alt="logo" />
                </a>
                <h1 className="text-2xl font-bold">{Messages.MSG_130}</h1>
                <p className="text-muted-foreground text-balance">
                  {Messages.MSG_141}
                </p>
              </div>
              {/* Email*/}
              <div className="flex flex-col gap-3">
                <Label htmlFor="email" className="block text-sm">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="teacher@lingolab.com hoặc student1@lingolab.com"
                  {...register("email")}
                />

                {errors.email && (
                  <p className="text-xs text-destructive text-sm">
                    {errors.email.message}
                  </p>
                )}
              </div>
              {/* Password*/}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="block text-sm">
                    {Messages.MSG_126}
                  </Label>
                  <a
                    href="/forgot-password"
                    className="text-sm text-primary hover:underline"
                  >
                    {Messages.MSG_056}
                  </a>
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder="Password123!"
                  {...register("password")}
                />

                {errors.password && (
                  <p className="text-xs text-destructive text-sm">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? Messages.MSG_137 : Messages.MSG_130}
              </Button>

              <div className="text-center">
                <p className="text-sm text-muted-foreground">
                  {Messages.MSG_138}{" "}
                  <a href="/signup" className="text-primary underline">
                    {Messages.MSG_139}
                  </a>
                </p>
              </div>
            </div>
          </form>
          <div className="bg-muted relative hidden md:block">
            <img
              src="/placeholderSignUp.png"
              alt="Image"
              className="absolute top-1/2 -translate-y-1/2 object-cover "
            />
          </div>
        </CardContent>
      </Card>
      <div className="text-xs text-balance px-6 text-center *:[a]:hover:text-primary text-muted-foreground *[a]:underline *[a]:underline-offset-4">
        {Messages.MSG_131}{" "}
        <a href="#">{Messages.MSG_132}</a> {Messages.MSG_133} <a href="#">{Messages.MSG_134}</a>
        .
      </div>
    </div>
  );
}
