"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchema } from "@/utils/validations/authSchema";
import { AuthForm, AuthFormField } from "@/components/auth";
import { Button } from "@/components/ui";
import { useDispatch } from "react-redux";
import { demoLogin } from "@/redux/features/auth";
import { demoUserData } from "@/api/demoUserData";
import Link from "next/link";
import Image from "next/image";
import styles from "../auth.module.css";
import googleIcon from "../../../../public/google.png";

const {uid, email, password } = demoUserData;

export default function Login() {
  const dispatch = useDispatch();

  const form = useForm({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: email,
      password: password,
    },
  });

  const { register, handleSubmit, formState } = form;
  const { errors } = formState;

  // Login user with email and password
  const onSubmit = (data) => {
    const userCredentials = {...data, uid};
    dispatch(demoLogin(userCredentials));

    typeof window === "undefined" ? null : localStorage.setItem("authenticated", true);
  };

  // Login user with Google
  const handleGoogleSignIn = () => {
    // dispatch(startGoogleSignIn());
  };

  return (
    <AuthForm
      title="Login"
      lead="Sign in as a guest to explore the app."
      onSubmit={handleSubmit(onSubmit)}
    >
      <AuthFormField
        label="Email"
        type="email"
        id="email"
        name="email"
        fieldIcon="alternate_email"
        register={register}
        errors={errors}
      />
      <AuthFormField
        label="Password"
        type="password"
        id="password"
        name="password"
        fieldIcon="remove_red_eye"
        register={register}
        errors={errors}
      />
      <p><Link href="/login">Forgot password?</Link></p>
      <div className={styles.form_btn_container}>
        <Button type="submit" label="Login" fullWidth size="medium" />
        <div className={styles.or_signin_text}>
          <h5>OR</h5>
        </div>
        <Button
          fullWidth
          label="Sign in with Google"
          onClick={handleGoogleSignIn}
          variant="outlined"
          size="medium"
          startIcon={
            <Image
              src={googleIcon}
              alt="Google icon"
              width={25}
              height={25}
              quality={100}
            />
          }
        />
      </div>
      {/* <p className={styles.form_footer_text}>
        Don't have an account? <Link href="/login">Sign up</Link>
      </p> */}
    </AuthForm>
  );
}
