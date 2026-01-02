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
import { Messages } from "@/constants/messages";

// BR1: Required fields validation
// BR2: Email format → MSG_001
// BR4: Password complexity → MSG_096-101 (detailed) or MSG_003 (summary)
const signUpSchema = z.object({
  lastname: z.string().min(1, { message: "Last name is required" }), // BR1
  firstname: z.string().min(1, { message: "First name is required" }), // BR1
  email: z.string().email({ message: Messages.MSG_001 }), // BR2
  password: z
    .string()
    .min(8, { message: Messages.MSG_096 }) // BR4
    .max(32, { message: Messages.MSG_097 }) // BR4
    .regex(/[A-Z]/, { message: Messages.MSG_098 }) // BR4
    .regex(/[a-z]/, { message: Messages.MSG_099 }) // BR4
    .regex(/[0-9]/, { message: Messages.MSG_100 }) // BR4
    .regex(/[!@#$%^&*(),.?":{}|<>]/, { message: Messages.MSG_101 }), // BR4
});

type SignUpFormValues = z.infer<typeof signUpSchema>;

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const navigate = useNavigate();
  const { register: registerUser, isLoading } = useAuthStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
  });

  const onSubmit = async (data: SignUpFormValues) => {
    try {
      const displayName = `${data.lastname} ${data.firstname}`.trim();
      
      await registerUser({
        email: data.email,
        password: data.password,
        displayName: displayName,
        uiLanguage: "vi",
      });

      toast.success(Messages.MSG_004); // BR5: Registration success
      navigate("/signin");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : Messages.MSG_500
      );
    }
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className='overflow-hidden p-0 border-border'>
        <CardContent className='grid p-0 md:grid-cols-2'>
          <form className='p-6 md:p-8' onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className='flex flex-col gap-6'>
              {/* Header*/}
              <div className='flex flex-col items-center gap-2 text-center'>
                <a href='/' className='mx-auto block w-fit text-center'>
                  <img src='/logo.svg' alt='logo' />
                </a>
                <h1 className='text-2xl font-bold'>{Messages.MSG_122}</h1>
                <p className='text-muted-foreground text-balance'>
                  {Messages.MSG_123}
                </p>
              </div>
              {/* Last name and First name */}
              <div className='grid grid-cols-2 gap-3'>
                <div className='space-y-2'>
                  <Label htmlFor='lastname' className='block text-sm'>
                    {Messages.MSG_124}
                  </Label>
                  <Input id='lastname' type='text' {...register("lastname")} />

                  {errors.lastname && (
                    <p className='text-xs text-destructive text-sm'>
                      {errors.lastname.message}
                    </p>
                  )}
                </div>
                <div className='space-y-2'>
                  <Label htmlFor='firstname' className='block text-sm'>
                    {Messages.MSG_125}
                  </Label>
                  <Input
                    id='firstname'
                    type='text'
                    {...register("firstname")}
                  />

                  {errors.firstname && (
                    <p className='text-xs text-destructive text-sm'>
                      {errors.firstname.message}
                    </p>
                  )}
                </div>
              </div>
              {/* Email*/}
              <div className='flex flex-col gap-3'>
                <Label htmlFor='email' className='block text-sm'>
                  Email
                </Label>
                <Input
                  id='email'
                  type='email'
                  placeholder='email@example.com'
                  {...register("email")}
                />

                {errors.email && (
                  <p className='text-xs text-destructive text-sm'>
                    {errors.email.message}
                  </p>
                )}
              </div>
              {/* Password*/}
              <div className='flex flex-col gap-3'>
                <Label htmlFor='password' className='block text-sm'>
                  {Messages.MSG_126}
                </Label>
                <Input
                  id='password'
                  type='password'
                  placeholder={Messages.MSG_127}
                  {...register("password")}
                />

                {errors.password && (
                  <p className='text-xs text-destructive text-sm'>
                    {errors.password.message}
                  </p>
                )}
              </div>

              <Button type='submit' className='w-full' disabled={isLoading}>
                {isLoading ? Messages.MSG_128 : Messages.MSG_122}
              </Button>

              <div className='text-center'>
                <p className='text-sm text-muted-foreground'>
                  {Messages.MSG_129}{" "}
                  <a href='/signin' className='text-primary underline'>
                    {Messages.MSG_130}
                  </a>
                </p>
              </div>
            </div>
          </form>
          <div className='bg-muted relative hidden md:block'>
            <img
              src='/placeholderSignUp.png'
              alt='Image'
              className='absolute top-1/2 -translate-y-1/2 object-cover '
            />
          </div>
        </CardContent>
      </Card>
      <div className='text-xs text-balance px-6 text-center *:[a]:hover:text-primary text-muted-foreground *[a]:underline *[a]:underline-offset-4'>
        {Messages.MSG_131}{" "}
        <a href='#'>{Messages.MSG_132}</a> {Messages.MSG_133} <a href='#'>{Messages.MSG_134}</a>
        .
      </div>
    </div>
  );
}
