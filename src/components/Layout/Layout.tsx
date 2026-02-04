import { ReactNode } from "react";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Navbar } from "@/components/Navbar";

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <ProtectedRoute>
      <>
        <Navbar />
        {children}
      </>
    </ProtectedRoute>
  );
};
