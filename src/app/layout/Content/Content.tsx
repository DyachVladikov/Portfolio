import type { ReactNode } from "react";
import Header from "@/widgets/header";
import Footer from "@/widgets/footer";

type ContentProps = {
  children: ReactNode;
};

const Content = ({ children }: ContentProps) => {
  return (
    <>
      <Header />
      <main className="portfolio">{children}</main>
      <Footer />
    </>
  );
};

export default Content;
