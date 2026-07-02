import AppProviders from "@/app/providers";
import Content from "@/app/layout/Content";
import Home from "@/pages/home";

const App = () => {
  return (
    <AppProviders>
      <Content>
        <Home />
      </Content>
    </AppProviders>
  );
};

export default App;
