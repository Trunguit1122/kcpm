import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authApi } from "@/services/api/auth";
import { ROUTES, Messages } from "@/constants";
import { toast } from "sonner";
import { Lock, CheckCircle, XCircle } from "lucide-react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, { message: Messages.MSG_096 })
      .max(32, { message: Messages.MSG_097 })
      .regex(/[A-Z]/, { message: Messages.MSG_098 })
      .regex(/[a-z]/, { message: Messages.MSG_099 })
      .regex(/[0-9]/, { message: Messages.MSG_100 })
      .regex(/[^A-Za-z0-9]/, {
        message: Messages.MSG_101,
      }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: Messages.MSG_102,
    path: ["confirmPassword"],
  });

type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;

const ResetPasswordPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState<"form" | "success" | "error">("form");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const token = searchParams.get("token");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = async (data: ResetPasswordFormValues) => {
    if (!token) {
      setStatus("error");
      setErrorMessage(Messages.MSG_044);
      return;
    }

    setIsLoading(true);
    try {
      await authApi.resetPassword(token, data.password);
      setStatus("success");
      toast.success(Messages.MSG_046); // Password changed successfully
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : Messages.MSG_043 // Password reset link has expired
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Check if token exists
  if (!token && status === "form") {
    return (
      <div className="bg-muted flex min-h-svh flex-col items-center justify-center p-6 md:p-10 absolute inset-0 z-0 bg-gradient-purple">
        <div className="w-full max-w-sm md:max-w-md">
          <Card className="overflow-hidden border-border">
            <CardContent className="p-6 md:p-8">
              <div className="flex flex-col items-center gap-6 text-center">
                <a href="/" className="mx-auto block w-fit">
                  <img src="/logo.svg" alt="logo" />
                </a>
                <XCircle className="h-16 w-16 text-destructive" />
                <h1 className="text-2xl font-bold text-destructive">
                  {Messages.MSG_065}
                </h1>
                <p className="text-muted-foreground">
                  {Messages.MSG_066}
                </p>
                <Button
                  onClick={() => navigate(ROUTES.FORGOT_PASSWORD)}
                  className="w-full"
                >
                  {Messages.MSG_067}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center p-6 md:p-10 absolute inset-0 z-0 bg-gradient-purple">
      <div className="w-full max-w-sm md:max-w-md">
        <Card className="overflow-hidden border-border">
          <CardContent className="p-6 md:p-8">
            <div className="flex flex-col gap-6">
              {/* Logo */}
              <div className="flex flex-col items-center gap-2 text-center">
                <a href="/" className="mx-auto block w-fit">
                  <img src="/logo.svg" alt="logo" />
                </a>
              </div>

              {status === "form" && (
                <>
                  {/* Header */}
                  <div className="flex flex-col items-center gap-2 text-center">
                    <div className="p-3 bg-primary/10 rounded-full">
                      <Lock className="h-8 w-8 text-primary" />
                    </div>
                    <h1 className="text-2xl font-bold">{Messages.MSG_068}</h1>
                    <p className="text-muted-foreground text-balance">
                      {Messages.MSG_069}
                    </p>
                  </div>

                  {/* Form */}
                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex flex-col gap-4"
                  >
                    <div className="flex flex-col gap-3">
                      <Label htmlFor="password" className="block text-sm">
                        {Messages.MSG_070}
                      </Label>
                      <Input
                        id="password"
                        type="password"
                        placeholder={Messages.MSG_071}
                        {...register("password")}
                      />
                      {errors.password && (
                        <p className="text-xs text-destructive">
                          {errors.password.message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-3">
                      <Label htmlFor="confirmPassword" className="block text-sm">
                        {Messages.MSG_072}
                      </Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        placeholder={Messages.MSG_073}
                        {...register("confirmPassword")}
                      />
                      {errors.confirmPassword && (
                        <p className="text-xs text-destructive">
                          {errors.confirmPassword.message}
                        </p>
                      )}
                    </div>

                    <div className="text-xs text-muted-foreground bg-muted p-3 rounded-lg">
                      <p className="font-medium mb-1">{Messages.MSG_074}</p>
                      <ul className="list-disc list-inside space-y-1">
                        <li>{Messages.MSG_075}</li>
                        <li>{Messages.MSG_076}</li>
                        <li>{Messages.MSG_077}</li>
                        <li>{Messages.MSG_078}</li>
                      </ul>
                    </div>

                    <Button type="submit" className="w-full" disabled={isLoading}>
                      {isLoading ? Messages.MSG_079 : Messages.MSG_068}
                    </Button>
                  </form>
                </>
              )}

              {status === "success" && (
                <div className="flex flex-col items-center gap-4 text-center">
                  <CheckCircle className="h-16 w-16 text-green-500" />
                  <h1 className="text-2xl font-bold text-green-600">
                    {Messages.MSG_080}
                  </h1>
                  <p className="text-muted-foreground">
                    {Messages.MSG_081}
                  </p>
                  <Button
                    onClick={() => navigate(ROUTES.SIGNIN)}
                    className="w-full mt-2"
                  >
                    {Messages.MSG_082}
                  </Button>
                </div>
              )}

              {status === "error" && (
                <div className="flex flex-col items-center gap-4 text-center">
                  <XCircle className="h-16 w-16 text-destructive" />
                  <h1 className="text-2xl font-bold text-destructive">
                    {Messages.MSG_083}
                  </h1>
                  <p className="text-muted-foreground">{errorMessage}</p>
                  <div className="flex flex-col gap-3 w-full mt-2">
                    <Button
                      onClick={() => navigate(ROUTES.FORGOT_PASSWORD)}
                      className="w-full"
                    >
                      {Messages.MSG_067}
                    </Button>
                    <Button
                      onClick={() => navigate(ROUTES.SIGNIN)}
                      variant="outline"
                      className="w-full"
                    >
                      {Messages.MSG_064}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ResetPasswordPage;

