import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <NavBar />
      <div className="grow">
        <AppRoutes />
      </div>
      <Footer />
    </div>
  );
}

export default App;
