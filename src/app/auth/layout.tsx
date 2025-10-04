// src/app/auth/layout.tsx

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // const { user } = await getUserServer();
  // if (user) redirect("/");
  return <section>{children}</section>;
}
