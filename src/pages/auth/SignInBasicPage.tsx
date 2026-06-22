import { AuthLayout, Button, FormField } from '@design-system/index';

const SignInBasicPage = () => {
  return (
    <AuthLayout eyebrow="Xintra" title="Sign In">
      <form className="xn-recipe">
        <FormField id="email" label="Email address" placeholder="name@example.com" type="email" />
        <FormField id="password" label="Password" placeholder="Enter your password" type="password" />
        <Button fullWidth type="submit" variant="primary">
          Sign In
        </Button>
      </form>
    </AuthLayout>
  );
};

export default SignInBasicPage;
