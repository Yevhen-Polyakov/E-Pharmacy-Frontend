import AuthProvider from "../components/AuthProvider/AuthProvider";

type Props = {
    children: React.ReactNode;
}

export default function AuthLayout({children}: Props) {
    return (
        <AuthProvider>
             {children}
        </AuthProvider>
       
    )
}